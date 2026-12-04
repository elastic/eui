import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { createTypeIndex, renderApiMarkdown } from './typedoc_props.mjs';
import {
  discoverDocs,
  discoverStoryIds,
  generatePrototype,
  parseDocument,
  toCodexMarkdown,
  toLlmsTxt,
  toMarkdownTwin,
  toWebsiteMdx,
  twinPath,
  validateDocument,
} from './export_codex.mjs';

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);

const source = `---
title: Button
description: "Button guidance."
navigation_title: "Button"
public_path: /docs/components/button/
codex_path: components/button.md
website_path: packages/website/docs/components/button.mdx
website_slug: /components/button
---

# Button

Use a button.

## Types

<!-- eui-story id="navigation-euibutton--documentation" label="Button playground" controls="true" -->

## Usage

Usage.

## Guidelines

Guidelines.

## API

<!-- eui-api definitions="EuiButton:EuiButtonProps" -->

## Related guidance

<!-- eui-related paths="/docs/patterns/save-buttons/" -->
`;

const text = (value) => [{ kind: 'text', text: value }];

const typeDocProject = {
  id: 0,
  name: 'project',
  children: [
    {
      id: 1,
      name: 'EuiButtonProps',
      kind: 256,
      children: [
        {
          id: 2,
          name: 'color',
          kind: 1024,
          flags: { isOptional: true },
          comment: { summary: text('Use `<span>` or <b> sparingly | really') },
          type: {
            type: 'union',
            types: [
              { type: 'literal', value: 'primary' },
              { type: 'literal', value: 'danger' },
            ],
          },
        },
        {
          id: 3,
          name: 'size',
          kind: 1024,
          flags: {},
          comment: {
            summary: text('Button size.\nSecond line.'),
            blockTags: [{ tag: '@default', content: text('m') }],
          },
          type: { type: 'intrinsic', name: 'string' },
        },
      ],
    },
    {
      id: 4,
      name: 'EuiButtonAliasProps',
      kind: 2097152,
      type: { type: 'reference', name: 'EuiButtonProps', target: 1 },
    },
  ],
};

const createFixture = () => {
  const fixtureRoot = fs.mkdtempSync(
    path.join(os.tmpdir(), 'eui-docs-prototype-')
  );
  const componentDirectory = path.join(
    fixtureRoot,
    'packages/eui/src/components/button'
  );
  fs.mkdirSync(componentDirectory, { recursive: true });
  fs.writeFileSync(path.join(componentDirectory, 'button.docs.md'), source);
  fs.writeFileSync(
    path.join(componentDirectory, 'button.stories.tsx'),
    `const meta = { title: 'Navigation/EuiButton' };
export default meta;
export const Documentation: Story = {};
`
  );
  const typeDocDirectory = path.join(fixtureRoot, 'packages/eui-docgen/dist');
  fs.mkdirSync(typeDocDirectory, { recursive: true });
  fs.writeFileSync(
    path.join(typeDocDirectory, 'docs-types.json'),
    JSON.stringify(typeDocProject)
  );
  const relatedDirectory = path.join(
    fixtureRoot,
    'packages/website/docs/patterns'
  );
  fs.mkdirSync(relatedDirectory, { recursive: true });
  fs.writeFileSync(
    path.join(relatedDirectory, 'save-buttons.mdx'),
    `---
title: Save buttons
description: Save action guidance.
---

# Save buttons
`
  );
  return fixtureRoot;
};

test('discovers colocated documentation sources only', () => {
  const fixtureRoot = createFixture();
  fs.writeFileSync(
    path.join(fixtureRoot, 'packages/eui/src/components/button/notes.md'),
    'not a source'
  );

  assert.deepEqual(
    discoverDocs(fixtureRoot).map((filePath) => path.basename(filePath)),
    ['button.docs.md']
  );
});

test('validates the Button page against existing stable story IDs', () => {
  const sourcePath = path.join(
    repoRoot,
    'packages/eui/src/components/button/button.docs.md'
  );
  const document = parseDocument(
    fs.readFileSync(sourcePath, 'utf8'),
    sourcePath
  );
  const storyIds = discoverStoryIds(repoRoot);

  assert.ok(storyIds.has('navigation-euibutton--documentation'));
  assert.ok(storyIds.has('navigation-euibuttonempty--documentation'));
  assert.ok(storyIds.has('navigation-euibuttonicon--documentation'));
  assert.doesNotThrow(() =>
    validateDocument({ ...document, sourcePath, storyIds })
  );
});

test('transforms stories and API references for each renderer', () => {
  const document = parseDocument(source);
  const relatedPages = new Map([
    [
      '/docs/patterns/save-buttons/',
      { title: 'Save buttons', description: 'Save action guidance.' },
    ],
  ]);
  const codex = toCodexMarkdown(document, relatedPages);
  const website = toWebsiteMdx(document, relatedPages);

  assert.match(
    codex,
    /https:\/\/eui\.elastic\.co\/storybook\/index\.html\?path=\/story\/navigation-euibutton--documentation/
  );
  assert.match(
    codex,
    /https:\/\/eui\.elastic\.co\/docs\/components\/button\/#api/
  );
  assert.doesNotMatch(codex, /eui-story|eui-api/);
  assert.match(
    website,
    /<StorybookEmbed id="navigation-euibutton--documentation" label="Button playground" controls/
  );
  assert.match(
    website,
    /<TypeDocPropTable displayName="EuiButton" typeName="EuiButtonProps" \/>/
  );
  assert.match(website, /<RelatedGuidanceCards items=/);
  assert.match(website, /^# Button$/m);
  assert.match(website, /slug: "\/components\/button"/);
});

test('rejects unknown stories and broken relative links', () => {
  const sourcePath = path.join(os.tmpdir(), 'button.docs.md');
  const document = parseDocument(source);

  assert.throws(
    () =>
      validateDocument({
        ...document,
        sourcePath,
        storyIds: new Set(),
      }),
    /unknown Storybook story/
  );

  assert.throws(
    () =>
      validateDocument({
        ...document,
        body: `${document.body}\n[Missing](missing.md)`,
        sourcePath,
        storyIds: new Set(['navigation-euibutton--documentation']),
      }),
    /broken relative link/
  );
});

test('generates disposable Codex and website output; check writes nothing', () => {
  const fixtureRoot = createFixture();
  generatePrototype({ repoRoot: fixtureRoot });

  const codexPath = path.join(
    fixtureRoot,
    'docs-codex/generated/components/button.md'
  );
  const docsetPath = path.join(fixtureRoot, 'docs-codex/docset.yml');
  const websitePath = path.join(
    fixtureRoot,
    'packages/website/docs/components/button.mdx'
  );

  assert.match(fs.readFileSync(codexPath, 'utf8'), /GENERATED FILE/);
  assert.match(
    fs.readFileSync(docsetPath, 'utf8'),
    /- file: generated\/components\/button\.md/
  );
  assert.match(fs.readFileSync(websitePath, 'utf8'), /GENERATED FILE/);
  const twin = fs.readFileSync(
    path.join(fixtureRoot, 'packages/website/static/docs/components/button.md'),
    'utf8'
  );
  assert.match(twin, /^type: component$/m);
  assert.match(twin, /\| `color` \|/);
  assert.doesNotMatch(twin, /eui-story|eui-api/);
  const llms = fs.readFileSync(
    path.join(fixtureRoot, 'packages/website/static/llms.txt'),
    'utf8'
  );
  assert.match(
    llms,
    /- \[Button\]\(https:\/\/eui\.elastic\.co\/docs\/components\/button\.md\): Button guidance\./
  );

  fs.rmSync(path.join(fixtureRoot, 'docs-codex'), { recursive: true });
  fs.rmSync(path.join(fixtureRoot, 'packages/website/static'), {
    recursive: true,
  });
  assert.doesNotThrow(() =>
    generatePrototype({ repoRoot: fixtureRoot, check: true })
  );
  assert.equal(fs.existsSync(codexPath), false, 'check must not write files');
  assert.equal(fs.existsSync(docsetPath), false, 'check must not write files');
});

test('renders API props as a Markdown table in the Codex output', () => {
  const index = createTypeIndex(typeDocProject);
  const definitions = [
    { displayName: 'EuiButton', typeName: 'EuiButtonProps' },
    { displayName: 'Alias', typeName: 'EuiButtonAliasProps' },
  ];
  const markdown = renderApiMarkdown(index, definitions);

  assert.match(markdown, /^### EuiButton$/m);
  assert.match(markdown, /^### Alias$/m);
  assert.match(markdown, /\| `color` \| `"primary" \\\| "danger"` \| No \|/);
  assert.match(markdown, /\| `size` \| `string` \| Yes \| `m` \|/);
  // pipes and newlines cannot break a row; "<" is escaped outside code only
  assert.match(markdown, /`<span>` or &lt;b> sparingly \\\| really/);
  assert.match(markdown, /Button size\. Second line\./);
  for (const line of markdown.split('\n').filter((l) => l.startsWith('| `'))) {
    assert.equal(line.match(/(?<!\\)\|/g).length, 6, line);
  }

  const codex = toCodexMarkdown(
    parseDocument(source),
    new Map([
      [
        '/docs/patterns/save-buttons/',
        { title: 'Save buttons', description: 'Save action guidance.' },
      ],
    ]),
    (defs) => renderApiMarkdown(index, defs)
  );
  assert.match(codex, /\| Prop \| Type \| Required \| Default \| Description \|/);
  assert.doesNotMatch(codex, /eui-api|public EUI API tables/);
});

test('fails clearly when the TypeDoc JSON or a type is missing', () => {
  const index = createTypeIndex(typeDocProject);
  assert.throws(
    () =>
      renderApiMarkdown(index, [{ displayName: 'X', typeName: 'NopeProps' }]),
    /TypeDoc reflection not found: NopeProps/
  );

  const fixtureRoot = createFixture();
  fs.rmSync(path.join(fixtureRoot, 'packages/eui-docgen'), {
    recursive: true,
  });
  assert.throws(
    () => generatePrototype({ repoRoot: fixtureRoot }),
    /docs-types\.json not found/
  );
});

test('builds the twin path and llms.txt from public_path', () => {
  const document = parseDocument(source);
  assert.equal(
    twinPath(document.metadata),
    'packages/website/static/docs/components/button.md'
  );
  const relatedPages = new Map([
    ['/docs/patterns/save-buttons/', { title: 'Save buttons', description: 'x' }],
  ]);
  assert.match(toLlmsTxt([document]), /Coverage is partial/);
  assert.match(
    toMarkdownTwin(document, relatedPages),
    /^url: https:\/\/eui\.elastic\.co\/docs\/components\/button\/$/m
  );
});
