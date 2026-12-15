import fs from 'node:fs';
import path from 'node:path';
import prettier from 'prettier';
import ts from 'typescript';

import {
  MARKER_ALL,
  renderSnippetTemplate,
  snippetMarker,
} from '../../packages/website/src/components/story_preview/snippet_template.cjs';

export { renderSnippetTemplate };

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

/** The object literal of the file's default export (`export default meta` or an object). */
const metaObject = (file) => {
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
  return meta && ts.isObjectLiteralExpression(meta) ? meta : undefined;
};

const metaTitle = (source) => {
  const title = metaObject(parse(source))?.properties.find(
    (p) => p.name?.getText() === 'title'
  );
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

const literalValue = (node) =>
  !node
    ? undefined
    : node.kind === ts.SyntaxKind.TrueKeyword
    ? true
    : node.kind === ts.SyntaxKind.FalseKeyword
    ? false
    : ts.isStringLiteralLike(node)
    ? node.text
    : ts.isNumericLiteral(node)
    ? Number(node.text)
    : undefined;

/**
 * The JSX with a marker for every attribute that reads a story arg, such as
 * `fill={fill}`, and the values the story's `args` give those props. The page
 * fills the markers in again when a reader changes a control.
 */
const withArgMarkers = (result, render, args, text) => {
  const param = render.parameters?.[0]?.name;
  if (!param || !ts.isObjectBindingPattern(param)) {
    return { template: text(result), args: {} };
  }

  const bound = new Set(param.elements.map((e) => e.name.getText()));
  const values = Object.fromEntries(
    (args?.properties ?? [])
      .filter(ts.isPropertyAssignment)
      .map((p) => [p.name.getText(), literalValue(p.initializer)])
      .filter(([name, value]) => bound.has(name) && value !== undefined)
  );
  const edits = [];

  const visit = (node) => {
    const expression =
      ts.isJsxAttribute(node) && node.initializer
        ? unwrap(node.initializer.expression)
        : undefined;
    if (
      expression &&
      ts.isIdentifier(expression) &&
      bound.has(expression.text)
    ) {
      edits.push({
        start: node.getStart(),
        end: node.end,
        text: snippetMarker(node.name.getText(), expression.text),
      });
    }
    ts.forEachChild(node, visit);
  };
  visit(result);

  return { template: text(result, edits), args: values };
};

const literalArgs = (args) =>
  Object.fromEntries(
    (args?.properties ?? [])
      .filter(ts.isPropertyAssignment)
      .map((p) => [p.name.getText(), literalValue(p.initializer)])
      .filter(([, value]) => value !== undefined)
  );

/**
 * A story without a `render` function shows `meta.component` with the meta and
 * story `args`. The meta `args` are the component defaults, so the snippet only
 * lists the props that differ from them.
 */
/** Formats code copied from a story, so JSX written on one line is readable. */
const formatSource = (code) => {
  try {
    return prettier
      .format(code, { parser: 'typescript', singleQuote: true, printWidth: 76 })
      .trim()
      .replace(/;$/, '');
  } catch {
    return code;
  }
};

const isJsx = (node) =>
  ts.isJsxElement(node) ||
  ts.isJsxSelfClosingElement(node) ||
  ts.isJsxFragment(node);

/**
 * Formats a snippet template. The markers are swapped for placeholder
 * attributes while prettier runs, because it cannot parse them.
 */
const formatTemplate = (template) => {
  const markers = [];
  const guarded = template.replace(/\u27e6[^\u27e7]*\u27e7/g, (marker) => {
    markers.push(marker);
    return ` __M${markers.length - 1} `;
  });

  try {
    const formatted = prettier
      .format(guarded, {
        parser: 'typescript',
        singleQuote: true,
        printWidth: 76,
      })
      .trim()
      .replace(/;$/, '');

    return formatted.replace(/(\s*)__M(\d+)\b/g, (_, space, index) =>
      markers[index] === MARKER_ALL
        ? markers[index]
        : `${space}${markers[index]}`
    );
  } catch {
    return template;
  }
};

/** Removes the common indentation of the lines after the first, then indents them. */
const reindent = (source, spaces) => {
  const lines = source.split('\n');
  const rest = lines.slice(1).filter((line) => line.trim());
  const common = Math.min(
    ...rest.map((line) => line.match(/^ */)[0].length),
    Infinity
  );
  return lines
    .map((line, i) =>
      i === 0
        ? line
        : ' '.repeat(spaces) + line.slice(common === Infinity ? 0 : common)
    )
    .join('\n');
};

/** Args that only make sense in Storybook, such as `action('onClick')`. */
const isStorybookOnly = (node) =>
  node.getText() === 'undefined' || /\baction\(/.test(node.getText());

const argsOnlyParts = (file, story, exportName) => {
  const meta = metaObject(file);
  const component = property(meta, 'component');
  if (!component || !ts.isIdentifier(component)) {
    throw new Error(
      `Story "${exportName}" has no render function and its meta has no component`
    );
  }

  const defaults = literalArgs(property(meta, 'args'));
  const storyArgs = property(story, 'args');
  const values = { ...defaults, ...literalArgs(storyArgs) };
  const { children, ...props } = values;
  const name = component.text;

  // Story args that are not plain values (JSX, arrays, objects) stay in the snippet as written
  let attributes = '';
  let childrenSource = typeof children === 'string' ? children : undefined;
  for (const member of storyArgs?.properties ?? []) {
    if (!ts.isPropertyAssignment(member)) continue;
    const initializer = unwrap(member.initializer);
    if (
      literalValue(initializer) !== undefined ||
      isStorybookOnly(initializer)
    ) {
      continue;
    }
    const key = member.name.getText();
    if (key === 'children') {
      childrenSource = ts.isJsxFragment(initializer)
        ? formatSource(
            initializer.children
              .map((child) => child.getText())
              .join('')
              .trim()
          )
        : isJsx(initializer)
        ? formatSource(initializer.getText())
        : ts.isArrayLiteralExpression(initializer) &&
          initializer.elements.every(isJsx)
        ? initializer.elements
            .map((element) => formatSource(element.getText()))
            .join('\n')
        : `{${initializer.getText()}}`;
    } else {
      attributes += `\n  ${key}={${reindent(
        formatSource(initializer.getText()),
        2
      )}}`;
    }
  }

  const open = `<${name}${MARKER_ALL}${attributes}${attributes ? '\n' : ''}`;
  const inner =
    childrenSource === undefined ? undefined : reindent(childrenSource, 2);

  return {
    template: formatTemplate(
      inner === undefined
        ? `${open} />`
        : inner.includes('\n')
        ? `${open}>\n  ${inner}\n</${name}>`
        : `${open}>${inner}</${name}>`
    ),
    args: props,
    defaults,
  };
};

/**
 * The snippet of a story: `parameters.codeSnippet.snippet` when the story sets
 * one, otherwise the JSX its `render` function returns, with the statements
 * before the return (for example `useState`).
 */
export const extractSnippetParts = (source, exportName) => {
  const file = parse(source);
  const text = (node, edits = []) => {
    const { character } = file.getLineAndCharacterOfPosition(node.getStart());
    let code = source.slice(node.getStart(), node.end);
    for (const edit of [...edits].sort((a, b) => b.start - a.start)) {
      code =
        code.slice(0, edit.start - node.getStart()) +
        edit.text +
        code.slice(edit.end - node.getStart());
    }
    return code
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
  if (manual && ts.isStringLiteralLike(manual)) {
    return { template: manual.text.trim(), args: {} };
  }

  const render = property(story, 'render');
  if (!render) return argsOnlyParts(file, story, exportName, text);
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

  const jsx = withArgMarkers(result, render, property(story, 'args'), text);
  return {
    template: formatTemplate(
      [...statements.map((statement) => text(statement)), jsx.template].join(
        '\n\n'
      )
    ),
    args: jsx.args,
    defaults: literalArgs(property(metaObject(file), 'args')),
  };
};

export const extractSnippet = (source, exportName) => {
  const { template, args, defaults } = extractSnippetParts(source, exportName);
  return renderSnippetTemplate(template, args, defaults);
};

export const snippetForStory = (componentsRoot, id) => {
  const { source, exportName } = findStory(componentsRoot, id);
  return extractSnippet(source, exportName);
};

export const snippetPartsForStory = (componentsRoot, id) => {
  const { source, exportName } = findStory(componentsRoot, id);
  return extractSnippetParts(source, exportName);
};
