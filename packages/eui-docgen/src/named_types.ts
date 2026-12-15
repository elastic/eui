import * as path from 'node:path';
import * as fs from 'node:fs/promises';
import * as glob from 'glob';

/**
 * Types and components named by the docs, by source file (relative to `src`,
 * without extension): the `eui-api` markers of the component docs, and the
 * `<PropTable definition={docgen.Name} />` of the website pages.
 */
export const collectNamedTypes = async (euiSrcPath: string) => {
  const wanted = new Map<string, Set<string>>();
  const add = (key: string, name: string) =>
    wanted.set(key, (wanted.get(key) ?? new Set()).add(name));

  for (const page of glob.sync(
    path.join(euiSrcPath, 'components/**/*.docs.md')
  )) {
    const text = await fs.readFile(page, 'utf8');
    for (const [, definitions] of text.matchAll(
      /eui-api definitions="([^"]+)"/g
    )) {
      for (const definition of definitions.split(',')) {
        const [name, file] = definition.split(':').map((part) => part.trim());
        add(path.join('components', file), name);
      }
    }
  }

  const websiteDocs = path.resolve(euiSrcPath, '../../website/docs');
  for (const page of glob.sync(path.join(websiteDocs, '**/*.mdx'))) {
    const text = await fs.readFile(page, 'utf8');
    for (const [, alias, module] of text.matchAll(
      /import (\w+) from '@elastic\/eui-docgen\/dist\/(components[^']*)'/g
    )) {
      const key = module.replace(/\.json$/, '');
      for (const [, name] of text.matchAll(
        new RegExp(`definition=\\{${alias}\\.(\\w+)\\}`, 'g')
      )) {
        add(key, name);
        add(`${key}/index`, name);
      }
    }
  }
  return wanted;
};
