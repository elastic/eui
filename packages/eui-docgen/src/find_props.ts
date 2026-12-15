import * as ts from 'typescript';
import type { PropParent } from './filter_prop';

export interface FoundProp {
  symbol: ts.Symbol;
  optionalInUnion: boolean;
}

/**
 * The props of a props type.
 * - A union has the props all its members share, then the props of single
 *   members, which are optional as a whole.
 * - An intersection with a deferred conditional type, as in a generic
 *   component, has no properties as a whole, so its members are read one by one.
 */
export const propsOf = (
  checker: ts.TypeChecker,
  type: ts.Type
): FoundProp[] => {
  const nonNullable = checker.getNonNullableType(type);
  const found = new Map<string, FoundProp>();
  const add = (symbol: ts.Symbol, optionalInUnion: boolean) => {
    if (!found.has(symbol.name))
      found.set(symbol.name, { symbol, optionalInUnion });
  };

  for (const symbol of checker.getPropertiesOfType(nonNullable)) {
    add(symbol, false);
  }

  if (nonNullable.isUnion()) {
    for (const member of nonNullable.types) {
      for (const { symbol } of propsOf(checker, member)) add(symbol, true);
    }
  } else if (found.size === 0 && nonNullable.isIntersection()) {
    for (const member of nonNullable.types) {
      if (member.flags & ts.TypeFlags.Conditional) continue;
      for (const prop of propsOf(checker, member)) {
        add(prop.symbol, prop.optionalInUnion);
      }
    }
  }
  return [...found.values()];
};

/** The interface or type alias that declares a prop, if there is one. */
export const parentOf = (symbol: ts.Symbol): PropParent | undefined => {
  const declaration = symbol.getDeclarations()?.[0];
  const parent = declaration?.parent;
  if (!declaration || !parent) return undefined;

  const fileName = declaration.getSourceFile().fileName;
  if (ts.isInterfaceDeclaration(parent)) {
    return { name: parent.name.text, fileName };
  }
  if (
    ts.isTypeLiteralNode(parent) &&
    ts.isTypeAliasDeclaration(parent.parent)
  ) {
    return { name: parent.parent.name.text, fileName };
  }
  return undefined;
};
