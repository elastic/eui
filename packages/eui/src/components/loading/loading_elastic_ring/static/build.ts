/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/**
 * Static assets of EuiLoadingElasticRing. `scripts/build-static-assets.js` runs
 * this after the compile step. See there for how it is run.
 *
 * Output: dist/loading_elastic_ring/, published as
 * `@elastic/eui/dist/loading_elastic_ring/`
 *
 * Files:
 * - `loading_elastic_ring.css`: styles. Link them in the `<head>`.
 * - `loading_elastic_ring.js`: script. It builds the ring and adds `exit()` to
 *   it. `exit()` settles the ring, fades it and its mark out, and returns a
 *   promise that resolves when the fade ends. The ring has `data-exiting` while
 *   it fades. The markup of the ring is in the script. It is rendered from
 *   `EuiLoadingElasticRingMarkup`, the one the component uses, when the files
 *   are built.
 *
 * Use in a server: serve the folder, then send
 * `<link rel="stylesheet" href=".../loading_elastic_ring.css">`, a mount
 * element where the ring goes, and
 * `<script src=".../loading_elastic_ring.js"></script>` after it. The mount
 * element is `<eui-loading-elastic-ring label="Loading">`: the script replaces
 * it with the ring, and `label` is the accessible name of the ring. It needs no
 * EUI code on the server. In the browser call
 * `await ring.exit()`. Set `--euiLoadingElasticRingMark` to change the color of
 * the centre mark.
 *
 * Rules:
 * - Sweep mode only, and no vendor prefixes: the browsers that Kibana supports
 *   do not need them. `compileAssets({ prefix: true })` adds them.
 * - `loading_elastic_ring_static.test.tsx` checks the output, and
 *   `loading_elastic_ring_static_minified.test.tsx` its size. Keep the files
 *   small: every page load sends them.
 */

import fs from 'fs';
import path from 'path';
import { createElement } from 'react';

import {
  compileStyles,
  inlineConstants,
} from '../../../../../scripts/static-assets/helpers';
import type { BuildStaticAssets } from '../../../../../scripts/static-assets/types';
import { EuiLoadingElasticRingMarkup } from '../loading_elastic_ring_markup';
import { useEuiTheme } from '../../../../services';
import { euiLoadingElasticRingStyles } from '../loading_elastic_ring.styles';

const ROOT = '.euiLoadingElasticRing';

/**
 * Tag of the element that the script replaces with the ring. Its `label`
 * attribute is the accessible name of the ring. The tag is not registered as a
 * custom element: it only marks where the ring goes.
 */
export const MOUNT_TAG = 'eui-loading-elastic-ring';

interface CompileAssetsOptions {
  /** The folder of the component, with `settle.ts` and `constants.ts` */
  componentDir: string;
  /**
   * Minify the styles and the script. On by default, because every page load
   * sends them.
   */
  minify?: boolean;
  /**
   * Add vendor prefixes. Off, because Kibana only supports browsers that do not
   * need them.
   */
  prefix?: boolean;
}

export const compileAssets = ({
  componentDir,
  minify = true,
  prefix = false,
}: CompileAssetsOptions): Record<string, string> => {
  /* eslint-disable @typescript-eslint/no-var-requires */
  // Required here and not imported:
  // - react-dom/server needs TextEncoder, which jsdom (the tests) sets late
  // - ESLint's import rules load all of `typescript` and run out of memory
  // - esbuild does not load in jsdom, and the tests skip it without `minify`
  const { renderToStaticMarkup } = require('react-dom/server');
  const typescript: typeof import('typescript') = require('typescript');
  const esbuild: typeof import('esbuild') | undefined = minify
    ? require('esbuild')
    : undefined;
  /* eslint-enable @typescript-eslint/no-var-requires */
  const readSource = (name: string) =>
    fs.readFileSync(path.join(componentDir, name), 'utf8');
  let theme!: ReturnType<typeof useEuiTheme>;

  renderToStaticMarkup(
    createElement(() => {
      theme = useEuiTheme();
      return null;
    })
  );
  const styles = euiLoadingElasticRingStyles(theme);
  const compiledCss = compileStyles(ROOT, styles.sweep, { prefix });
  // esbuild keeps the order of the rules, which matters: the settling rules win
  const css = esbuild
    ? esbuild.transformSync(compiledCss, { loader: 'css', minify: true }).code
    : compiledCss;

  // Script: the settle code of the component, as a plain script
  const code = typescript
    .transpileModule(
      inlineConstants(readSource('settle.ts'), readSource('constants.ts')),
      {
        compilerOptions: {
          module: typescript.ModuleKind.ESNext,
          target: typescript.ScriptTarget.ES2019,
          removeComments: true,
        },
      }
    )
    .outputText.replace(/^export /gm, '');
  // The sweep ring while loading, as the component renders it. The script sets
  // its accessible name from the label of the mount element.
  const markup = renderToStaticMarkup(
    createElement(EuiLoadingElasticRingMarkup, {
      mode: 'sweep',
      phase: 'loading',
      idPrefix: 'euiLoadingElasticRingArrangement',
      role: 'progressbar',
    })
  );

  const script = [
    '(function () {',
    code.trim(),
    `const RING_MARKUP = ${JSON.stringify(markup)};`,
    `const mountElasticRing = (mount) => {
  const template = document.createElement('template');
  template.innerHTML = RING_MARKUP;
  const ring = template.content.firstElementChild;
  const label = mount.getAttribute('label');
  if (label) ring.setAttribute('aria-label', label);
  mount.replaceWith(ring);
  return ring;
};`,
    `const mountAndAttach = (mount) => attachElasticRing(mountElasticRing(mount));`,
    'window.EuiLoadingElasticRing = { mount: mountAndAttach, attach: attachElasticRing };',
    '// Rings that are already in the page, then the rings to build',
    "document.querySelectorAll('.euiLoadingElasticRing').forEach(attachElasticRing);",
    `document.querySelectorAll('${MOUNT_TAG}').forEach(mountAndAttach);`,
    '})();',
    '',
  ].join('\n');
  const js = esbuild
    ? esbuild.transformSync(script, {
        loader: 'js',
        minify: true,
        target: 'es2019',
      }).code
    : script;

  return {
    'loading_elastic_ring.css': `${css}\n`,
    'loading_elastic_ring.js': js,
  };
};

export const buildStaticAssets: BuildStaticAssets = ({
  distDir,
  sourceDir,
}) => ({
  outDir: path.join(distDir, 'loading_elastic_ring'),
  files: compileAssets({ componentDir: path.join(sourceDir, '..') }),
});
