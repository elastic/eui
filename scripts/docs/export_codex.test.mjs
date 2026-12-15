import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  discoverDocs,
  extractStoryReferences,
  generatePrototype,
  parseDocument,
  renderApiMarkdown,
  toMarkdown,
  toWebsiteMdx,
} from './export_codex.mjs';

const snippets = {
  'navigation-euibutton--documentation':
    '<EuiButton fill>Save changes</EuiButton>',
};

const docgen = {
  EuiButton: {
    props: {
      color: {
        name: 'color',
        description: 'Use `<span>` or <b> | really',
        isRequired: false,
        type: { name: 'enum', raw: '"primary" | "danger"' },
      },
      size: {
        name: 'size',
        description: 'Button size.',
        isRequired: true,
        defaultValue: 'm',
        type: { name: 'string' },
      },
    },
  },
};

const source = `---
title: Button
description: "Button guidance."
docs_path: navigation/buttons/button
---

# Button

<!-- eui-story id="navigation-euibutton--documentation" label="Button" -->

## Usage

Usage.

## API

<!-- eui-api definitions="EuiButton:button/button" -->

## Related guidance

- [Save buttons](/docs/patterns/save-buttons/)
`;

const parse = (content = source) => parseDocument(content, 'button.docs.md');
const renderApi = () => '### EuiButton';

const createFixture = () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'eui-docs-'));
  const write = (file, content) => {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), content);
  };
  write('packages/eui/src/components/button/button.docs.md', source);
  write('packages/eui/src/components/button/notes.md', 'not a source');
  write(
    'packages/eui/src/components/button/button.stories.tsx',
    `const meta = { title: 'Navigation/EuiButton' };
export default meta;
export const Documentation = {
  render: (_args) => <EuiButton fill>Save changes</EuiButton>,
};
`
  );
  write(
    'packages/eui-docgen/dist/components/button/button.json',
    JSON.stringify(docgen)
  );
  return root;
};

test('discovers only colocated *.docs.md sources', () => {
  assert.deepEqual(
    discoverDocs(createFixture()).map((file) => path.basename(file)),
    ['button.docs.md']
  );
});

test('uses the last part of docs_path as the slug and requires the frontmatter', () => {
  assert.equal(parse().metadata.slug, 'button');
  assert.throws(
    () => parseDocument('---\ntitle: Button\n---\n# Button', 'button.docs.md'),
    /needs title, description and docs_path/
  );
});

test('writes the Markdown with snippets and absolute links', () => {
  const codex = toMarkdown(parse(), snippets, renderApi);

  assert.match(codex, /```tsx\n<EuiButton fill>Save changes<\/EuiButton>\n```/);
  assert.match(
    codex,
    /\[Button in Storybook\]\(https:\/\/eui\.elastic\.co\/storybook\/index\.html\?path=\/story\/navigation-euibutton--documentation\)/
  );
  assert.match(
    codex,
    /\]\(https:\/\/eui\.elastic\.co\/docs\/patterns\/save-buttons\/\)/
  );
  assert.match(codex, /^### EuiButton$/m);
  assert.doesNotMatch(codex, /eui-story|eui-api/);
});

test('writes the website page with a story preview and a props table', () => {
  const website = toWebsiteMdx(parse(), snippets);

  assert.match(
    website,
    /<StoryPreview id="navigation-euibutton--documentation" label="Button" height=\{120\} controls=\{\[\]\} snippet=\{"<EuiButton fill>Save changes<\/EuiButton>"\} \/>/
  );
  assert.match(
    website,
    /import docgen0 from '@elastic\/eui-docgen\/dist\/components\/button\/button\.json';/
  );
  assert.match(website, /<PropTable definition=\{docgen0\.EuiButton\} \/>/);
  assert.doesNotMatch(website, /slug:/);
});

test('lets a story reference set the preview height', () => {
  const document = parse(
    source.replace('label="Button"', 'label="Button" height="320"')
  );

  assert.match(toWebsiteMdx(document, snippets), /height=\{320\}/);
});

test('rejects a story that does not exist', () => {
  const root = createFixture();
  fs.writeFileSync(
    path.join(root, 'packages/eui/src/components/button/button.docs.md'),
    source.replace('euibutton--documentation', 'euibutton--missing')
  );

  assert.throws(() => generatePrototype({ repoRoot: root }), /not found/);
});

test('generates the Codex, website and agent-facing files', () => {
  const root = createFixture();
  generatePrototype({ repoRoot: root });

  for (const file of [
    'packages/website/static/docs/docset.yml',
    'packages/website/static/docs/index.md',
    'packages/website/docs/components/navigation/buttons/button.mdx',
    'packages/website/static/docs/components/button.md',
    'packages/website/static/llms.txt',
  ]) {
    assert.ok(fs.existsSync(path.join(root, file)), file);
  }
  assert.match(
    fs.readFileSync(
      path.join(root, 'packages/website/docs/components/.gitignore'),
      'utf8'
    ),
    /^\/\.gitignore\n\/navigation\/buttons\/button\.mdx$/m
  );
});

test('renders API props as Markdown tables', () => {
  const markdown = renderApiMarkdown([
    { displayName: 'EuiButton', props: docgen.EuiButton.props },
  ]);

  assert.match(markdown, /^### EuiButton$/m);
  assert.match(markdown, /\| `color` \| `"primary" \\\| "danger"` \| No \|/);
  assert.match(markdown, /\| `size` \| `string` \| Yes \| `m` \|/);
  assert.match(markdown, /`<span>` or <b> \\\| really/);
});

test('removes the pages it generated last time', () => {
  const root = createFixture();
  generatePrototype({ repoRoot: root });

  const components = path.join(root, 'packages/website/docs/components');
  fs.writeFileSync(path.join(components, 'old.mdx'), 'stale');
  fs.appendFileSync(path.join(components, '.gitignore'), '/old.mdx\n');
  generatePrototype({ repoRoot: root });

  assert.ok(!fs.existsSync(path.join(components, 'old.mdx')));
});

test('turns in-page links in prop descriptions into plain text', () => {
  const markdown = renderApiMarkdown([
    {
      displayName: 'EuiX',
      props: {
        a: {
          name: 'a',
          type: { name: 'boolean' },
          isRequired: false,
          description:
            'Needs [`scrollable`](#scrollable) and [docs](https://x.y).',
        },
      },
    },
  ]);

  assert.match(markdown, /Needs `scrollable` and \[docs\]\(https:\/\/x\.y\)\./);
});

test('writes admonitions as docs-builder directives and converts them for the website', () => {
  const document = {
    metadata: { title: 'X', description: 'x', docsPath: 'x', slug: 'x' },
    body: [
      '# X',
      '',
      ':::{warning} Careful',
      'Do not do this.',
      ':::',
      '',
      ':::{important}',
      'Data can be lost.',
      ':::',
      '',
      ':::{accessibility}',
      'Add a label.',
      ':::',
    ].join('\n'),
  };

  const website = toWebsiteMdx(document, {});
  assert.match(website, /^:::warning Careful$/m);
  assert.match(website, /^:::danger$/m);
  assert.match(website, /^:::accessibility$/m);

  const markdown = toMarkdown(document, {}, () => '');
  assert.match(markdown, /^:::\{warning\} Careful$/m);
  assert.match(markdown, /^:::\{important\}$/m);
  assert.match(markdown, /^:::\{note\} Accessibility$/m);
});

test('keeps paragraph breaks and list items in a props table cell', () => {
  const markdown = renderApiMarkdown([
    {
      displayName: 'EuiX',
      props: {
        a: {
          name: 'a',
          type: { name: 'string' },
          isRequired: false,
          description:
            'Colors:\n- accent\n- warning\n\nSecond paragraph\nwrapped.',
        },
      },
    },
  ]);

  assert.match(
    markdown,
    /Colors:<br>- accent<br>- warning<br><br>Second paragraph wrapped\./
  );
});

test('writes consecutive Do and Dont markers as one row of guidelines', () => {
  const id = 'navigation-euibutton--documentation';
  const document = {
    metadata: { title: 'X', description: 'x', docsPath: 'x', slug: 'x' },
    body: [
      '# X',
      '',
      `<!-- eui-do id="${id}" text="Use a filled button for the main action." height="80" -->`,
      `<!-- eui-dont id="${id}" text="Do not fill every button." -->`,
      '## After',
    ].join('\n'),
  };

  const website = toWebsiteMdx(document, snippets);
  assert.match(website, /<GuidelineStories>/);
  assert.match(
    website,
    /<GuidelineStory type="do" id="navigation-euibutton--documentation" text="Use a filled button for the main action\." label="Use a filled button for the main action\." height=\{80\} \/>/
  );
  assert.match(website, /<GuidelineStory type="dont" .* height=\{200\} \/>/);
  assert.doesNotMatch(website, /eui-do|eui-dont/);

  const codex = toMarkdown(document, snippets, renderApi);
  assert.match(codex, /\*\*Do:\*\* Use a filled button for the main action\./);
  assert.match(codex, /\*\*Don't:\*\* Do not fill every button\./);
  assert.match(codex, /```tsx\n<EuiButton fill>Save changes<\/EuiButton>\n```/);
  assert.doesNotMatch(codex, /eui-do|eui-dont/);
  assert.match(codex, /documentation\)\n\n## After/);
});

test('marks a beta or deprecated page in the sidebar and with a note', () => {
  const document = parseDocument(
    '---\ntitle: X\ndescription: x\ndocs_path: x\nstatus: beta\n---\n# X\n\nBody.\n',
    'x.docs.md'
  );
  assert.equal(document.metadata.status, 'beta');

  const website = toWebsiteMdx(document, {});
  assert.match(website, /sidebar_custom_props:\n {2}status: "beta"/);
  assert.match(website, /:::note Beta/);

  const codex = toMarkdown(document, {}, renderApi);
  assert.match(codex, /# X\n\n:::\{note\} Beta/);

  assert.throws(
    () =>
      parseDocument(
        '---\ntitle: X\ndescription: x\ndocs_path: x\nstatus: new\n---\n# X\n',
        'x.docs.md'
      ),
    /status must be one of beta, deprecated/
  );
});

test('gives a related guidance card the screenshot of its page when there is one', () => {
  const document = {
    metadata: { title: 'X', description: 'x', docsPath: 'x', slug: 'x' },
    body: [
      '# X',
      '',
      '## Related guidance',
      '',
      '- [Badge](/docs/components/badge/)',
      '- [Tabs](/docs/components/tabs/)',
    ].join('\n'),
  };

  const website = toWebsiteMdx(
    document,
    {},
    () => 'A description.',
    (href) =>
      href.includes('badge')
        ? '@site/static/img/components/badge.png'
        : undefined
  );

  assert.match(
    website,
    /\{ label: "Badge", href: "\/docs\/components\/badge\/", description: "A description\.", image: require\("@site\/static\/img\/components\/badge\.png"\)\.default \}/
  );
  assert.match(
    website,
    /\{ label: "Tabs", href: "\/docs\/components\/tabs\/", description: "A description\." \}/
  );
});

test('writes a Do or Dont that only exists as an image', () => {
  const document = {
    metadata: { title: 'X', description: 'x', docsPath: 'x', slug: 'x' },
    body: [
      '# X',
      '',
      '<!-- eui-do image="/img/guidelines/x/do.png" alt="Good layout" text="Center the empty state." -->',
      '<!-- eui-dont image="/img/guidelines/x/dont.png" alt="Bad layout" text="Do not align it left." -->',
    ].join('\n'),
  };

  const website = toWebsiteMdx(document, {});
  assert.match(
    website,
    /<GuidelineStory type="do" image="\/img\/guidelines\/x\/do\.png" alt="Good layout" text="Center the empty state\." \/>/
  );

  const codex = toMarkdown(document, {}, renderApi);
  assert.match(
    codex,
    /\*\*Do:\*\* Center the empty state\.\n\n!\[Good layout\]\(https:\/\/eui\.elastic\.co\/img\/guidelines\/x\/do\.png\)/
  );
  assert.deepEqual(extractStoryReferences(document.body), []);
});
