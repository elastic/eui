/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

export interface StaticAssetsContext {
  /** `packages/eui` */
  packageRootDir: string;
  /** `packages/eui/dist`: one folder per component is written into it. */
  distDir: string;
  /** The folder of the `static/build.ts` that is running */
  sourceDir: string;
}

export interface StaticAssets {
  /** The folder to write the files to */
  outDir: string;
  /** The content of each file, by file name */
  files: Record<string, string>;
}

/** What a component exports as `buildStaticAssets` from its `static/build.ts` */
export type BuildStaticAssets = (context: StaticAssetsContext) => StaticAssets;
