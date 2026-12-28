/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/**
 * Writes static assets of components that must work on pages without React,
 * such as the Kibana boot screen. Nothing is kept by hand: the files come from
 * the component and its styles.
 *
 * `yarn build` runs it (`yarn build:static-assets`). The files are written into
 * `dist/`, one folder per component, next to the icon files. They are published
 * apart from the compiled code, so that consumers that remove `es/` or `lib/`
 * from a distribution keep them.
 *
 * A component opts in with a `static/build.ts` in its folder. It is not
 * compiled or published: this script bundles it with esbuild and runs it. It
 * exports `buildStaticAssets`, see `static-assets/types.ts`. Helpers to share
 * are in `static-assets/helpers.ts`.
 */

/* eslint-disable @typescript-eslint/no-var-requires */
const fs = require('fs');
const path = require('path');
const Module = require('module');
const glob = require('glob');
const esbuild = require('esbuild');

const packageRootDir = path.resolve(__dirname, '..');
const distDir = path.join(packageRootDir, 'dist');
const srcDir = path.join(packageRootDir, 'src');

/** Loads a TypeScript file. Its `node_modules` imports stay external. */
const loadTypeScript = (file) => {
  const { outputFiles } = esbuild.buildSync({
    entryPoints: [file],
    bundle: true,
    packages: 'external',
    platform: 'node',
    format: 'cjs',
    // The package marks some modules as free of side effects, but the theme
    // needs their imports
    ignoreAnnotations: true,
    write: false,
  });
  const loaded = new Module(file, module);

  loaded.filename = file;
  loaded.paths = Module._nodeModulePaths(path.dirname(file));
  loaded._compile(outputFiles[0].text, file);

  return loaded.exports;
};

const main = () => {
  glob
    .sync('**/static/build.ts', { cwd: srcDir, absolute: true })
    .sort()
    .forEach((file) => {
      const { outDir, files } = loadTypeScript(file).buildStaticAssets({
        packageRootDir,
        distDir,
        sourceDir: path.dirname(file),
      });

      fs.mkdirSync(outDir, { recursive: true });
      Object.entries(files).forEach(([name, content]) =>
        fs.writeFileSync(path.join(outDir, name), content)
      );
      console.log(
        `[static assets] Wrote ${
          Object.keys(files).length
        } files to ${path.relative(packageRootDir, outDir)}`
      );
    });
};

main();
