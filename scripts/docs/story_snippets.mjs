import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const slug = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Storybook turns `KitchenSink` into `kitchen-sink`
const exportSlug = (name) => slug(name.replace(/([a-z0-9])([A-Z])/g, '$1 $2'));

const parse = (source) =>
  ts.createSourceFile(
    'story.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );

const unwrapExpression = (node) =>
  node &&
  (ts.isParenthesizedExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isAsExpression(node))
    ? unwrapExpression(node.expression)
    : node;

/** The `title` of the file's default export (`export default meta` or an object). */
const metaTitle = (source) => {
  const file = parse(source);
  const exported = file.statements.find(ts.isExportAssignment)?.expression;
  let meta = unwrapExpression(exported);
  if (meta && ts.isIdentifier(meta)) {
    meta = unwrapExpression(
      file.statements
        .filter(ts.isVariableStatement)
        .flatMap((statement) => [...statement.declarationList.declarations])
        .find((declaration) => declaration.name.getText() === meta.text)
        ?.initializer
    );
  }
  const title =
    meta &&
    ts.isObjectLiteralExpression(meta) &&
    meta.properties.find((p) => p.name?.getText() === 'title');
  return title &&
    ts.isPropertyAssignment(title) &&
    ts.isStringLiteralLike(title.initializer)
    ? title.initializer.text
    : undefined;
};

const indexes = new Map();

/** Maps every Storybook ID under `componentsRoot` to its story file and export name. */
const storyIndex = (componentsRoot) => {
  if (!indexes.has(componentsRoot)) {
    const index = new Map();
    const files = fs
      .readdirSync(componentsRoot, { recursive: true })
      .filter((file) => file.endsWith('.stories.tsx'));

    for (const file of files) {
      const source = fs.readFileSync(path.join(componentsRoot, file), 'utf8');
      const title = metaTitle(source);
      if (!title) continue;

      for (const [, exportName] of source.matchAll(/export const (\w+)\b/g)) {
        index.set(`${slug(title)}--${exportSlug(exportName)}`, {
          source,
          exportName,
        });
      }
    }
    indexes.set(componentsRoot, index);
  }
  return indexes.get(componentsRoot);
};

export const findStory = (componentsRoot, id) => {
  const story = storyIndex(componentsRoot).get(id);
  if (!story) throw new Error(`Story "${id}" not found`);
  return story;
};

const property = (node, name) => {
  const found = node?.properties?.find((p) => p.name?.getText() === name);
  return found && (ts.isPropertyAssignment(found) ? found.initializer : found);
};

const unwrap = (node) =>
  node && ts.isParenthesizedExpression(node) ? unwrap(node.expression) : node;

/**
 * The snippet of a story: `parameters.codeSnippet.snippet` when the story sets
 * one, otherwise the JSX its `render` function returns, with the statements
 * before the return (for example `useState`).
 */
export const extractSnippet = (source, exportName) => {
  const file = parse(source);
  const text = (node) => {
    const { character } = file.getLineAndCharacterOfPosition(node.getStart());
    return source
      .slice(node.getStart(), node.end)
      .split('\n')
      .map((line, i) =>
        i ? line.replace(new RegExp(`^ {0,${character}}`), '') : line
      )
      .join('\n');
  };

  const story = file.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations])
    .find(
      (declaration) => declaration.name.getText() === exportName
    )?.initializer;

  const manual = property(
    property(property(story, 'parameters'), 'codeSnippet'),
    'snippet'
  );
  if (manual && ts.isStringLiteralLike(manual)) return manual.text.trim();

  const render = property(story, 'render');
  const body = render && (ts.isBlock(render.body) ? render.body : null);
  const statements = body ? [...body.statements] : [];
  const last = statements.pop();
  const result = unwrap(
    body
      ? last && ts.isReturnStatement(last)
        ? last.expression
        : null
      : render?.body
  );
  if (!result)
    throw new Error(
      `Story "${exportName}" has no render function that returns JSX`
    );

  const tag = ts.isJsxElement(result)
    ? result.openingElement.tagName.getText()
    : ts.isJsxSelfClosingElement(result)
    ? result.tagName.getText()
    : 'Eui';
  if (!tag.startsWith('Eui')) {
    throw new Error(
      `Story "${exportName}" renders <${tag}>. Render an EUI component directly, or set parameters.codeSnippet.snippet.`
    );
  }

  return [...statements.map(text), text(result)].join('\n\n');
};

export const snippetForStory = (componentsRoot, id) => {
  const { source, exportName } = findStory(componentsRoot, id);
  return extractSnippet(source, exportName);
};
