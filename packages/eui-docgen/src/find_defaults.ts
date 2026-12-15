import * as ts from 'typescript';

/** Strips wrappers such as `memo(...)`, `forwardRef(...)` and `as`/parentheses. */
const unwrap = (node: ts.Node | undefined): ts.Node | undefined => {
  if (!node) return undefined;
  if (ts.isCallExpression(node)) return unwrap(node.arguments[0]);
  if (
    ts.isParenthesizedExpression(node) ||
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node)
  ) {
    return unwrap(node.expression);
  }
  return node;
};

const fromBinding = (
  pattern: ts.BindingName,
  defaults: Record<string, string>
) => {
  if (!ts.isObjectBindingPattern(pattern)) return;
  for (const element of pattern.elements) {
    if (!element.initializer || element.dotDotDotToken) continue;
    const name = (element.propertyName ?? element.name).getText();
    defaults[name] = element.initializer.getText();
  }
};

type FunctionNode =
  | ts.ArrowFunction
  | ts.FunctionExpression
  | ts.FunctionDeclaration;

const isFunction = (node: ts.Node | undefined): node is FunctionNode =>
  !!node &&
  (ts.isArrowFunction(node) ||
    ts.isFunctionExpression(node) ||
    ts.isFunctionDeclaration(node));

const functionOf = (declaration: ts.Node): FunctionNode | undefined => {
  const node = ts.isVariableDeclaration(declaration)
    ? unwrap(declaration.initializer)
    : declaration;
  return isFunction(node) ? node : undefined;
};

const fromFunction = (fn: FunctionNode, defaults: Record<string, string>) => {
  const [param] = fn.parameters;
  if (!param) return;
  fromBinding(param.name, defaults);

  // `const { a = 1 } = props;` at the top of the body
  if (ts.isIdentifier(param.name) && fn.body && ts.isBlock(fn.body)) {
    for (const statement of fn.body.statements) {
      if (!ts.isVariableStatement(statement)) continue;
      for (const variable of statement.declarationList.declarations) {
        if (
          variable.initializer &&
          ts.isIdentifier(variable.initializer) &&
          variable.initializer.text === param.name.text
        ) {
          fromBinding(variable.name, defaults);
        }
      }
    }
  }
};

/**
 * The code-based defaults of a component: destructuring defaults in the first
 * parameter of a function component, or `static defaultProps` of a class.
 * When a component only wraps another one in the same file, that one is used.
 */
export const findDefaults = (
  declaration: ts.Node,
  sourceFile: ts.SourceFile
): Record<string, string> => {
  const defaults: Record<string, string> = {};

  if (ts.isClassDeclaration(declaration)) {
    for (const member of declaration.members) {
      if (
        ts.isPropertyDeclaration(member) &&
        member.name.getText() === 'defaultProps' &&
        member.initializer &&
        ts.isObjectLiteralExpression(member.initializer)
      ) {
        for (const prop of member.initializer.properties) {
          if (ts.isPropertyAssignment(prop)) {
            defaults[prop.name.getText()] = prop.initializer.getText();
          }
        }
      }
    }
    return defaults;
  }

  const own = functionOf(declaration);
  if (own) fromFunction(own, defaults);
  if (Object.keys(defaults).length > 0) return defaults;

  const text = declaration.getText();
  for (const statement of sourceFile.statements) {
    if (statement === declaration.parent?.parent) continue;
    const candidates = ts.isVariableStatement(statement)
      ? [...statement.declarationList.declarations]
      : [statement];
    for (const candidate of candidates) {
      const name = ts.isVariableDeclaration(candidate)
        ? candidate.name.getText()
        : ts.isFunctionDeclaration(candidate)
        ? candidate.name?.text
        : undefined;
      const fn = functionOf(candidate);
      if (fn && name && new RegExp(`\\b${name}\\b`).test(text)) {
        fromFunction(fn, defaults);
      }
    }
  }
  return defaults;
};
