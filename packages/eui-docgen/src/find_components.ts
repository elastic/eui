import * as ts from 'typescript';

export interface FoundComponent {
  name: string;
  /** The declaration the component is defined in, used to read default props */
  declaration: ts.Node;
  propsType: ts.Type;
}

const elementLike = /Element|ReactNode|ReactPortal|ReactText|^null$/;

/**
 * Finds the React components exported from a file: functions and objects
 * callable with a props object that return JSX, and classes with a `props` and
 * `render` member.
 */
export const findComponents = (
  checker: ts.TypeChecker,
  sourceFile: ts.SourceFile
): FoundComponent[] => {
  const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
  if (!moduleSymbol) return [];

  const found: FoundComponent[] = [];
  for (const exported of checker.getExportsOfModule(moduleSymbol)) {
    const symbol =
      exported.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(exported)
        : exported;
    const declaration = symbol.valueDeclaration;
    if (!declaration || declaration.getSourceFile().fileName.includes('node_modules')) {
      continue;
    }

    const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
    const propsType = propsTypeOf(checker, type, declaration);
    if (propsType) {
      found.push({ name: exported.name, declaration, propsType });
    }
  }
  return found;
};

/** An object with named properties, such as the options of a hook or a function. */
const isOptionsObject = (checker: ts.TypeChecker, type: ts.Type) => {
  const nonNullable = checker.getNonNullableType(type);
  return (
    !!(nonNullable.flags & (ts.TypeFlags.Object | ts.TypeFlags.Intersection)) &&
    nonNullable.getCallSignatures().length === 0 &&
    !checker.isArrayType(nonNullable) &&
    checker.getPropertiesOfType(nonNullable).length > 0
  );
};

const propsTypeOf = (
  checker: ts.TypeChecker,
  type: ts.Type,
  declaration: ts.Node
): ts.Type | undefined => {
  for (const signature of type.getConstructSignatures()) {
    const instance = signature.getReturnType();
    const props = instance.getProperty('props');
    if (props && instance.getProperty('render')) {
      return checker.getTypeOfSymbolAtLocation(props, declaration);
    }
  }

  for (const signature of type.getCallSignatures()) {
    const [param] = signature.getParameters();
    if (!param) continue;

    const paramType = checker.getTypeOfSymbolAtLocation(param, declaration);
    const returnType = checker.typeToString(signature.getReturnType());
    if (
      returnType.split(' | ').every((part) => elementLike.test(part)) ||
      isOptionsObject(checker, paramType)
    ) {
      return paramType;
    }
  }
  return undefined;
};

export interface FoundProp {
  symbol: ts.Symbol;
  /** True when not every variant of a union has the prop */
  optionalInUnion: boolean;
}

/**
 * The props of a props type.
 * - A union has the props all its members share, then the props of single
 *   members, which are optional as a whole.
 * - An intersection with a deferred conditional type, as in a generic
 *   component, has no properties as a whole, so its members are read one by one.
 */
export const propsOf = (checker: ts.TypeChecker, type: ts.Type): FoundProp[] => {
  const nonNullable = checker.getNonNullableType(type);
  const found = new Map<string, FoundProp>();
  const add = (symbol: ts.Symbol, optionalInUnion: boolean) => {
    if (!found.has(symbol.name)) found.set(symbol.name, { symbol, optionalInUnion });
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

/**
 * Exported interfaces and type aliases by name. They are documented like
 * components, with their properties as props, so that a props table can show
 * the shape of an object prop such as `EuiBreadcrumb`.
 */
export const findTypes = (
  checker: ts.TypeChecker,
  sourceFile: ts.SourceFile,
  names: ReadonlySet<string>
): FoundComponent[] => {
  const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
  if (!moduleSymbol) return [];

  const found: FoundComponent[] = [];
  for (const exported of checker.getExportsOfModule(moduleSymbol)) {
    if (!names.has(exported.name)) continue;
    const symbol =
      exported.flags & ts.SymbolFlags.Alias
        ? checker.getAliasedSymbol(exported)
        : exported;
    const declaration = symbol.declarations?.[0];
    if (
      declaration &&
      symbol.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)
    ) {
      found.push({
        name: exported.name,
        declaration,
        propsType: checker.getDeclaredTypeOfSymbol(symbol),
      });
    }
  }
  return found;
};
