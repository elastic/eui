import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

export const STATUSES = ['beta', 'deprecated'];

/**
 * `deprecated` or `beta` when the JSDoc of the component named by the first
 * definition of an `eui-api` marker has that tag.
 */
export const declaredStatus = (componentsRoot, definitions) => {
  const [name, file] = definitions
    .split(',')[0]
    .split(':')
    .map((part) => part.trim());
  const sourcePath = ['.tsx', '.ts']
    .map((extension) => path.join(componentsRoot, file + extension))
    .find((candidate) => fs.existsSync(candidate));
  if (!sourcePath) return undefined;

  const source = ts.createSourceFile(
    sourcePath,
    fs.readFileSync(sourcePath, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );
  const declaration = source.statements.find(
    (statement) =>
      (ts.isVariableStatement(statement) &&
        statement.declarationList.declarations.some(
          (variable) => variable.name.getText() === name
        )) ||
      ((ts.isFunctionDeclaration(statement) ||
        ts.isClassDeclaration(statement)) &&
        statement.name?.getText() === name)
  );
  const tags = declaration
    ? ts.getJSDocTags(declaration).map((tag) => tag.tagName.text)
    : [];
  return STATUSES.find((status) => tags.includes(status));
};

const NOTES = {
  beta: ':::{note} Beta\nThis component is in beta. Its API may change.\n:::',
  deprecated:
    ':::{warning} Deprecated\nThis component is deprecated. Do not use it in new code.\n:::',
};

/** Puts the status note right after the page title. */
export const withStatusNote = (body, status) =>
  status ? body.replace(/^(# .*)$/m, `$1\n\n${NOTES[status]}`) : body;
