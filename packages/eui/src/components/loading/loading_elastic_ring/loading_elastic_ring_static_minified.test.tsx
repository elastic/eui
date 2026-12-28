/**
 * @jest-environment node
 */
/* eslint-disable local/require-license-header */
/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

// esbuild needs the node environment, so the minified output has its own file
import { compileAssets } from './static/build'; // the generator the build runs

describe('EuiLoadingElasticRing static assets, minified', () => {
  const files = compileAssets({
    componentDir: __dirname,
  });
  const css = files['loading_elastic_ring.css'];
  const js = files['loading_elastic_ring.js'];

  // The static files are served to every page load, so their size is checked
  it('stays small', () => {
    expect(css.length).toBeLessThan(12 * 1024);
    // The markup of the ring is in the script
    expect(js.length).toBeLessThan(18 * 1024);
  });

  it('keeps the settling rules after the loop animations, so they win', () => {
    expect(css).toContain('infinite');
    expect(css.indexOf('[data-settling]')).toBeGreaterThan(
      css.lastIndexOf('infinite')
    );
  });

  it('is a valid script', () => {
    expect(() => new Function(js)).not.toThrow();
  });
});
