import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import {
  extractSnippet,
  extractSnippetParts,
  findStory,
  renderSnippetTemplate,
} from './story_snippets.mjs';

test('takes the JSX of an expression render function', () => {
  const source = `export const Documentation = {
  render: (_args) => <EuiButton fill>Save changes</EuiButton>,
};`;

  assert.equal(
    extractSnippet(source, 'Documentation'),
    '<EuiButton fill>Save changes</EuiButton>'
  );
});

test('keeps the statements before the returned JSX and removes the indentation', () => {
  const source = `export const Documentation = {
  render: function Render() {
    const [selected, setSelected] = useState([]);

    return (
      <EuiComboBox
        selectedOptions={selected}
        onChange={setSelected}
      />
    );
  },
};`;

  assert.equal(
    extractSnippet(source, 'Documentation'),
    `const [selected, setSelected] = useState([]);

<EuiComboBox selectedOptions={selected} onChange={setSelected} />`
  );
});

test('prefers parameters.codeSnippet.snippet', () => {
  const source = `export const Documentation = {
  parameters: { codeSnippet: { snippet: \`<EuiDataGrid aria-label="Users" />\` } },
  render: () => <StatefulDataGrid />,
};`;

  assert.equal(
    extractSnippet(source, 'Documentation'),
    '<EuiDataGrid aria-label="Users" />'
  );
});

test('rejects a render function that returns a wrapper component', () => {
  const source = `export const Documentation = {
  render: () => <StatefulComboBox />,
};`;

  assert.throws(
    () => extractSnippet(source, 'Documentation'),
    /renders <StatefulComboBox>/
  );
});

test('rejects a story without a render function', () => {
  assert.throws(
    () =>
      extractSnippet('export const Playground = { args: {} };', 'Playground'),
    /no render function/
  );
});

test('finds a story by its Storybook ID using the title of the default export', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'eui-stories-'));
  fs.mkdirSync(path.join(root, 'button'));
  fs.writeFileSync(
    path.join(root, 'button/button.stories.tsx'),
    `const toast = { title: 'Hello from Toast!' };
const meta: Meta = { title: 'Navigation/EuiButton' };
export default meta;
export const KitchenSink = {};`
  );

  assert.equal(
    findStory(root, 'navigation-euibutton--kitchen-sink').exportName,
    'KitchenSink'
  );
  assert.throws(
    () => findStory(root, 'navigation-euibutton--nope'),
    /not found/
  );
});

test('fills in the story args for props the render function reads', () => {
  const source = `export const Documentation = {
  args: { fill: true, size: 'm', isLoading: false, rows: 3 },
  render: ({ fill, size, isLoading, rows, color }) => (
    <EuiButton fill={fill} size={size} isLoading={isLoading} rows={rows} color={color}>
      Save
    </EuiButton>
  ),
};`;

  assert.equal(
    extractSnippet(source, 'Documentation'),
    `<EuiButton fill size="m" rows={3}>
  Save
</EuiButton>`
  );
});

test('keeps a template that the page can fill in when a control changes', () => {
  const source = `export const Documentation = {
  args: { fill: true, size: 'm' },
  render: ({ fill, size }) => <EuiButton fill={fill} size={size}>Save</EuiButton>,
};`;

  const { template, args } = extractSnippetParts(source, 'Documentation');

  assert.deepEqual(args, { fill: true, size: 'm' });
  assert.equal(
    renderSnippetTemplate(template, { fill: false, size: 's' }),
    '<EuiButton size="s">\n  Save\n</EuiButton>'
  );
  assert.equal(
    renderSnippetTemplate(template, { size: 'm' }),
    '<EuiButton size="m">\n  Save\n</EuiButton>'
  );
});

test('derives the snippet of a story without render from the meta component and args', () => {
  const source = `const meta = {
  title: 'Display/EuiBadge',
  component: EuiBadge,
  args: { color: 'default', isDisabled: false },
};
export default meta;

export const Playground = {
  args: { children: 'Badge text', color: 'success' },
};`;

  const parts = extractSnippetParts(source, 'Playground');

  assert.equal(
    extractSnippet(source, 'Playground'),
    '<EuiBadge color="success">Badge text</EuiBadge>'
  );
  assert.equal(
    renderSnippetTemplate(
      parts.template,
      { ...parts.args, color: 'default', isDisabled: true },
      parts.defaults
    ),
    '<EuiBadge isDisabled>Badge text</EuiBadge>'
  );
});
