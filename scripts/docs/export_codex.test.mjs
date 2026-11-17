import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  discoverDocs,
  discoverStoryIds,
  generatePrototype,
  parseDocument,
  toCodexMarkdown,
  toWebsiteMdx,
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
api_import: "@elastic/eui-docgen/dist/components/button"
---

# Button

Use a button.

<!-- eui-story id="navigation-euibutton--playground" label="Button playground" -->

<!-- eui-api components="EuiButton" -->
`;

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
export const Playground: Story = {};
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

test('validates the Button pilot against existing stable story IDs', () => {
  const sourcePath = path.join(
    repoRoot,
    'packages/eui/src/components/button/button.docs.md'
  );
  const document = parseDocument(
    fs.readFileSync(sourcePath, 'utf8'),
    sourcePath
  );
  const storyIds = discoverStoryIds(repoRoot);

  assert.ok(storyIds.has('navigation-euibutton--playground'));
  assert.ok(storyIds.has('navigation-euibuttonempty--playground'));
  assert.ok(storyIds.has('navigation-euibuttonicon--playground'));
  assert.doesNotThrow(() =>
    validateDocument({ ...document, sourcePath, storyIds })
  );
});

test('transforms stories and API references for each renderer', () => {
  const document = parseDocument(source);
  const codex = toCodexMarkdown(document);
  const website = toWebsiteMdx(document);

  assert.match(
    codex,
    /https:\/\/eui\.elastic\.co\/storybook\/index\.html\?path=\/story\/navigation-euibutton--playground/
  );
  assert.match(
    codex,
    /https:\/\/eui\.elastic\.co\/docs\/components\/button\/#props/
  );
  assert.doesNotMatch(codex, /eui-story|eui-api/);
  assert.match(
    website,
    /<StorybookEmbed id="navigation-euibutton--playground" label="Button playground"/
  );
  assert.match(website, /<PropTable definition={docgen.EuiButton} \/>/);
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
        storyIds: new Set(['navigation-euibutton--playground']),
      }),
    /broken relative link/
  );
});

test('generates disposable Codex and website output and detects staleness', () => {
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
  assert.doesNotThrow(() =>
    generatePrototype({ repoRoot: fixtureRoot, check: true })
  );

  fs.appendFileSync(codexPath, '\nstale');
  assert.throws(
    () => generatePrototype({ repoRoot: fixtureRoot, check: true }),
    /is stale/
  );
});
