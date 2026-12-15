import * as ts from 'typescript';
import type { ProcessedComponentPropType } from './process_component';

const reactElementTypeExpanded =
  'ReactElement<any, string | JSXElementConstructor<any>>';

const reactNodeTypeExpanded =
  /(string \| number \| boolean \| {} \| ReactElement \| ReactNodeArray \| ReactPortal)( \| \({} & string\).+\(ReactPortal & string\))?/g;

// The first few keys of `keyof HTMLElementTagNameMap`. When all appear in a
// union, it is the list of HTML elements, which is too long to show.
const intrinsicValues = [
  '"a"',
  '"abbr"',
  '"address"',
  '"animate"',
  '"animateMotion"',
  '"animateTransform"',
  '"area"',
  '"article"',
  '"aside"',
  '"audio"',
];

const flags =
  ts.TypeFormatFlags.NoTruncation |
  ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope;

/** Removes one pair of parentheses that wrap the whole text, as in `(() => void)`. */
const unwrapParens = (text: string) => {
  if (!text.startsWith('(') || !text.endsWith(')')) return text;
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(') depth++;
    if (text[i] === ')') depth--;
    if (depth === 0 && i < text.length - 1) return text;
  }
  return text.slice(1, -1);
};

const isLiteralUnion = (type: ts.Type) =>
  type.isUnion() &&
  type.types.every(
    (member) =>
      member.flags &
      (ts.TypeFlags.StringLiteral |
        ts.TypeFlags.NumberLiteral |
        ts.TypeFlags.BooleanLiteral)
  );

/**
 * The alias of a prop written as a generic alias such as `Ref<HTMLElement>`.
 * The checked type of an optional prop loses it, because `undefined` is added.
 */
const aliasedType = (checker: ts.TypeChecker, symbol: ts.Symbol) => {
  const declaration = symbol.valueDeclaration;
  if (
    !declaration ||
    !(ts.isPropertySignature(declaration) || ts.isPropertyDeclaration(declaration)) ||
    !declaration.type ||
    !ts.isTypeReferenceNode(declaration.type)
  ) {
    return undefined;
  }
  const declared = checker.getTypeFromTypeNode(declaration.type);
  const args = declared.aliasTypeArguments ?? [];
  return declared.aliasSymbol &&
    args.length > 0 &&
    !args.some((arg) => arg.flags & ts.TypeFlags.TypeParameter) &&
    !isLiteralUnion(declared)
    ? declared
    : undefined;
};

export const formatType = (
  checker: ts.TypeChecker,
  symbol: ts.Symbol,
  location: ts.Node
): ProcessedComponentPropType => {
  const type = checker.getTypeOfSymbolAtLocation(symbol, location);

  let name = checker.typeToString(
    aliasedType(checker, symbol) ?? type,
    undefined,
    flags
  );
  if (symbol.flags & ts.SymbolFlags.Optional) {
    // `undefined` only repeats "optional"
    const stripped = name
      .replace(/ \| undefined$/, '')
      .replace(/^undefined \| /, '');
    name = stripped === name ? name : unwrapParens(stripped);
  }
  const parts = type.isUnion()
    ? type.types.map((member) => checker.typeToString(member, undefined, flags))
    : [name];

  if (name === 'ReactText') name = 'string | number';
  if (name === 'Primitive') name = 'boolean | number | string';

  name = name
    .replace(reactElementTypeExpanded, 'ReactElement')
    .replace(reactNodeTypeExpanded, 'ReactNode');

  if (intrinsicValues.every((value) => parts.includes(value))) {
    name = 'any HTML Element';
  }

  return { name };
};
