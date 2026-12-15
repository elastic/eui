import * as path from 'node:path';
import * as ts from 'typescript';
import { cleanDefault } from './clean_default';
import { summaryOf, commentOf, tagOf } from './comments';
import { filterProp } from './filter_prop';
import { findDefaults } from './find_defaults';
import { FoundComponent, findComponents, findTypes } from './find_components';
import { parentOf, propsOf } from './find_props';
import { formatType } from './format_type';
import type { DocgenProject } from './project';
import { processComponent, ProcessedComponent } from './process_component';

const documentComponent = (
  { checker, context }: DocgenProject,
  component: FoundComponent,
  filePath: string
): ProcessedComponent => {
  const extendsNames: string[] = [];
  const defaults = findDefaults(
    component.declaration,
    component.declaration.getSourceFile()
  );
  const props: ProcessedComponent['props'] = {};

  for (const { symbol, optionalInUnion } of propsOf(
    checker,
    component.propsType
  )) {
    const parent = parentOf(symbol);
    if (!filterProp(symbol.name, parent, component.name, extendsNames)) {
      continue;
    }

    const comment = commentOf(context, symbol);
    const defaultValue =
      defaults[symbol.name] ??
      tagOf(comment, '@default') ??
      tagOf(comment, '@defaultValue');

    props[symbol.name] = {
      name: symbol.name,
      description: summaryOf(comment),
      isRequired:
        !optionalInUnion &&
        !(symbol.flags & ts.SymbolFlags.Optional) &&
        defaults[symbol.name] === undefined,
      defaultValue: cleanDefault(defaultValue),
      type: formatType(checker, symbol, component.declaration),
    };
  }

  return processComponent({
    displayName: component.name,
    filePath,
    extendsNames,
    props,
  });
};

/**
 * The components, hooks and named types exported from a file.
 * @param srcPath the `src` folder, which the file path is relative to
 * @param namedTypes names to document even though they are no components
 */
export const documentFile = (
  project: DocgenProject,
  file: string,
  srcPath: string,
  namedTypes: ReadonlySet<string> = new Set()
): Record<string, ProcessedComponent> => {
  const sourceFile = project.program.getSourceFile(file);
  if (!sourceFile) return {};

  const found = findComponents(project.checker, sourceFile);
  const names = new Set(found.map((component) => component.name));
  found.push(
    ...findTypes(project.checker, sourceFile, namedTypes).filter(
      (type) => !names.has(type.name)
    )
  );

  const filePath = path.relative(srcPath, file);
  return Object.fromEntries(
    found.map((component) => [
      component.name,
      documentComponent(project, component, filePath),
    ])
  );
};
