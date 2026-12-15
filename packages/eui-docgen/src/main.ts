import * as path from 'node:path';
import * as fs from 'node:fs/promises';
import * as glob from 'glob';
import * as ts from 'typescript';
import {
  Application,
  Comment,
  Context,
  LogLevel,
  ReflectionKind,
  TSConfigReader,
} from 'typedoc';
import { filterProp, PropParent } from './filter_prop';
import { findDefaults } from './find_defaults';
import { findComponents, propsOf } from './find_components';
import { formatType } from './format_type';
import { processComponent, ProcessedComponent } from './process_component';

const getFiles = (euiPath: string): Array<string> =>
  glob.sync(
    path.join(
      euiPath,
      'src/!(test)/**/!(*.spec|*.test|*.stories|*.styles|*.a11y).{ts,tsx}'
    ),
    { absolute: true }
  );

const parentOf = (symbol: ts.Symbol): PropParent | undefined => {
  const declaration = symbol.getDeclarations()?.[0];
  const parent = declaration?.parent;
  if (!declaration || !parent) return undefined;

  const fileName = declaration.getSourceFile().fileName;
  if (ts.isInterfaceDeclaration(parent)) {
    return { name: parent.name.text, fileName };
  }
  if (ts.isTypeLiteralNode(parent) && ts.isTypeAliasDeclaration(parent.parent)) {
    return { name: parent.parent.name.text, fileName };
  }
  return undefined;
};

/** The comment of the first declaration that is not from `node_modules`, so EUI's own docs win. */
const commentOf = (context: Context, symbol: ts.Symbol) => {
  const declarations = symbol.getDeclarations() ?? [];
  const own = declarations.filter(
    (declaration) => !declaration.getSourceFile().fileName.includes('node_modules')
  );
  for (const declaration of own) {
    const comment = context.getNodeComment(declaration, false);
    if (comment) return comment;
  }
  return context.getComment(symbol, ReflectionKind.Property);
};

/** Matches the docgen output: no code fences, no quotes around strings. */
const cleanDefault = (value: string | undefined) =>
  value
    ?.replace(/^```\w*\n?|\n?```$/g, '')
    .trim()
    .replace(/^(['"`])(.*)\1$/s, '$2');

const main = async () => {
  const distPath = path.resolve(__dirname, '../dist');
  const euiPackagePath = path.resolve(__dirname, '../../eui');
  const euiSrcPath = path.join(euiPackagePath, 'src');
  const files = getFiles(euiPackagePath);

  console.log('Generating docgen data for @elastic/eui');

  const app = await Application.bootstrapWithPlugins(
    {
      entryPoints: files,
      entryPointStrategy: 'resolve',
      tsconfig: path.join(euiPackagePath, 'tsconfig.json'),
      logLevel: LogLevel.Error,
    },
    [new TSConfigReader()]
  );
  const project = await app.convert();
  const program = app.getEntryPoints()?.[0]?.program;
  if (!project || !program) {
    throw new Error('TypeDoc could not convert @elastic/eui');
  }
  const checker = program.getTypeChecker();
  const context = new Context(app.converter, [program], project);
  context.setActiveProgram(program);

  let i = 0;
  for (const file of files) {
    const fileRelativePath = path.relative(euiSrcPath, file);
    const sourceFile = program.getSourceFile(file);
    const results: Record<string, ProcessedComponent> = {};

    for (const component of sourceFile
      ? findComponents(checker, sourceFile)
      : []) {
      const extendsNames: string[] = [];
      const defaults = findDefaults(component.declaration, sourceFile!);
      const props: ProcessedComponent['props'] = {};

      for (const { symbol, optionalInUnion } of propsOf(
        checker,
        component.propsType
      )) {
        const parent = parentOf(symbol);
        if (
          !filterProp(symbol.name, parent, component.name, extendsNames)
        ) {
          continue;
        }

        const comment = commentOf(context, symbol);
        const tag = (name: `@${string}`) =>
          comment?.getTag(name)
            ? Comment.combineDisplayParts(comment.getTag(name)!.content).trim()
            : undefined;
        const defaultValue =
          defaults[symbol.name] ?? tag('@default') ?? tag('@defaultValue');

        props[symbol.name] = {
          name: symbol.name,
          description: comment
            ? Comment.combineDisplayParts(comment.summary)
            : '',
          isRequired:
            !optionalInUnion &&
            !(symbol.flags & ts.SymbolFlags.Optional) &&
            defaults[symbol.name] === undefined,
          defaultValue: cleanDefault(defaultValue),
          type: formatType(checker, symbol, component.declaration),
        };
      }

      results[component.name] = processComponent({
        displayName: component.name,
        filePath: fileRelativePath,
        extendsNames,
        props,
      });
    }

    const distFilePath = path
      .join(distPath, fileRelativePath)
      .replace(/.tsx?$/, '.json');
    await fs.mkdir(path.dirname(distFilePath), { recursive: true });
    await fs.writeFile(distFilePath, JSON.stringify(results, null, 2));

    process.stdout.write(
      `\x1b[2KProcessed ${i}/${files.length} files - ${fileRelativePath}\r`
    );
    i++;
  }

  console.log('\n🎉 Docgen generation done');
};

main();
