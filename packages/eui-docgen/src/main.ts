import * as path from 'node:path';
import * as fs from 'node:fs/promises';
import * as glob from 'glob';
import { documentFile } from './document_file';
import { collectNamedTypes } from './named_types';
import { createProject } from './project';

const getFiles = (euiPath: string): Array<string> =>
  glob.sync(
    path.join(
      euiPath,
      'src/!(test)/**/!(*.spec|*.test|*.stories|*.styles|*.a11y).{ts,tsx}'
    ),
    { absolute: true }
  );

const main = async () => {
  const distPath = path.resolve(__dirname, '../dist');
  const euiPackagePath = path.resolve(__dirname, '../../eui');
  const srcPath = path.join(euiPackagePath, 'src');
  const files = getFiles(euiPackagePath);

  console.log('Generating docgen data for @elastic/eui');
  const project = await createProject(
    files,
    path.join(euiPackagePath, 'tsconfig.json')
  );
  const namedTypes = await collectNamedTypes(srcPath);

  for (const [index, file] of files.entries()) {
    const relativePath = path.relative(srcPath, file);
    const results = documentFile(
      project,
      file,
      srcPath,
      namedTypes.get(relativePath.replace(/\.tsx?$/, ''))
    );

    const outputPath = path
      .join(distPath, relativePath)
      .replace(/\.tsx?$/, '.json');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, JSON.stringify(results, null, 2));

    process.stdout.write(
      `\x1b[2KProcessed ${index}/${files.length} files - ${relativePath}\r`
    );
  }

  console.log('\n🎉 Docgen generation done');
};

main();
