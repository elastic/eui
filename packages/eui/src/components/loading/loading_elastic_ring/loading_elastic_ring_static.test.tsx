/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { TextEncoder } from 'util';

import { EuiLoadingElasticRing } from './loading_elastic_ring';
import { compileAssets, MOUNT_TAG } from './static/build'; // the generator the build runs

// react-dom/server needs TextEncoder, which jsdom does not have
(global as any).TextEncoder = TextEncoder;
/* eslint-disable @typescript-eslint/no-var-requires */
const { renderToStaticMarkup } = require('react-dom/server');
/* eslint-enable @typescript-eslint/no-var-requires */

const generate = (overrides = {}) =>
  compileAssets({
    componentDir: __dirname,
    // esbuild does not load in jsdom: the minified output is tested in
    // loading_elastic_ring_static_minified.test.tsx
    minify: false,
    ...overrides,
  });

type Ring = HTMLElement & { exit: () => Promise<void> };

describe('EuiLoadingElasticRing static assets', () => {
  const files = generate();

  // Runs the script as a browser does: a classic script, in the global scope
  const runScript = () => {
    const script = document.createElement('script');
    script.textContent = files['loading_elastic_ring.js'];
    document.head.appendChild(script);
    script.remove();
  };

  // What a server sends: the mount element. The script replaces it with the ring.
  const mountRing = (label = 'Loading') => {
    document.body.innerHTML = `<${MOUNT_TAG}></${MOUNT_TAG}>`;
    document.body.firstElementChild!.setAttribute('label', label);
    runScript();

    return document.querySelector('.euiLoadingElasticRing') as Ring;
  };
  const markup = mountRing().outerHTML;

  describe('mount element', () => {
    it('is replaced by the ring, with the label as its accessible name', () => {
      const ring = mountRing('Loading Elastic');

      expect(document.querySelector(MOUNT_TAG)).toBeNull();
      expect(document.body.children).toHaveLength(1);
      expect(document.body.firstElementChild).toBe(ring);
      expect(ring.getAttribute('role')).toBe('progressbar');
      expect(ring.getAttribute('aria-label')).toBe('Loading Elastic');
    });

    it('does not read the label as HTML', () => {
      const ring = mountRing('A "B" <c> &amp; d');

      expect(ring.getAttribute('aria-label')).toBe('A "B" <c> &amp; d');
    });

    it('builds a ring that is already in the page: it has no label to set', () => {
      document.body.innerHTML = markup;
      runScript();
      const ring = document.querySelector('.euiLoadingElasticRing') as Ring;

      expect(document.querySelectorAll('.euiLoadingElasticRing')).toHaveLength(
        1
      );
      expect(typeof ring.exit).toBe('function');
    });
  });

  describe('markup', () => {
    it('is the markup of the component, with fixed classes', () => {
      expect(markup).toMatch(
        /^<div class="euiLoadingElasticRing" data-mode="sweep" data-phase="loading" role="progressbar" aria-label="Loading">/
      );
    });

    it('has no Emotion classes, style tags or float noise', () => {
      expect(markup).not.toMatch(/css-|<style|data-emotion/);
      expect(markup).not.toMatch(
        /(dasharray|dashoffset|scale)[=(][^">)]*\d\.\d{5,}/
      );
    });

    // The static markup must not drift from the component
    it('is the same as the markup of EuiLoadingElasticRing', () => {
      const component = renderToStaticMarkup(
        <EuiLoadingElasticRing aria-label="Loading" />
      )
        .replace(/<style[^>]*data-emotion[^>]*>[\s\S]*?<\/style>/g, '')

        .replace(/ ?css-[\w-]+/g, '')
        .replace(/class=" +/g, 'class="');

      // The ids are generated, so the static ones have a fixed prefix
      const fixed = component.replace(
        /euiLoadingElasticRingArrangement_[a-z-]*?id/g,
        'euiLoadingElasticRingArrangement'
      );

      expect(markup).toBe(fixed);
    });
  });

  describe('styles', () => {
    const css = files['loading_elastic_ring.css'];

    it('has the fixed class and the attribute styles', () => {
      expect(css).toContain('.euiLoadingElasticRing[data-phase=');
      expect(css).toContain('.euiLoadingElasticRing[data-settling]');
      expect(css).toContain('.euiLoadingElasticRing[data-exiting]');
      expect(css).toContain('.euiLoadingElasticRing__markFill{fill:var(');
    });

    it('has the settling rules after the loop animations, so they win', () => {
      expect(css).toContain('infinite');
      expect(css.indexOf('[data-settling]')).toBeGreaterThan(
        css.lastIndexOf('infinite')
      );
    });

    it('has only the sweep mode, and no global styles', () => {
      expect(css).not.toContain("data-mode='pulse'");
      expect(css).not.toMatch(/box-sizing|html,body|euiColorMode/);
      expect(css).not.toMatch(/css-[a-z0-9]/);
    });

    it('has every keyframes block it uses, and no other', () => {
      const defined = [...css.matchAll(/@keyframes ([\w-]+)/g)].map(
        (m) => m[1]
      );
      // An animation can list several keyframes: `animation:a 1s,b 2s`
      const used = [...css.matchAll(/animation-[a-z0-9]+(?=[ ;,}])/g)]
        .map((m) => m[0])
        .filter((name) => name !== 'animation-name');

      expect(defined.length).toBeGreaterThan(0);
      expect(new Set(defined)).toEqual(new Set(used));
    });

    it('has no vendor prefixes by default, and has them when asked', () => {
      expect(css).not.toMatch(/-(webkit|moz|ms)-/);
      expect(generate({ prefix: true })['loading_elastic_ring.css']).toMatch(
        /-webkit-/
      );
    });
  });

  describe('script', () => {
    const setup = () => mountRing();

    it('has no imports: the constants are in the script', () => {
      const js = files['loading_elastic_ring.js'];

      expect(js).not.toMatch(/\bimport\b|\brequire\(/);

      expect(js).toContain('const SETTLE_MS = 600;');
      expect(js).toContain(
        "const SLOWDOWN_PROPERTY = '--euiLoadingElasticRingSlowdown';"
      );
    });

    it('attaches exit to a ring in the page', async () => {
      const ring = setup();

      expect(typeof ring.exit).toBe('function');
      expect(ring.hasAttribute('data-exiting')).toBe(false);
      // Indeterminate while loading, as the component is
      expect(ring.hasAttribute('aria-valuenow')).toBe(false);

      const exiting = ring.exit();
      // Complete at once, as the component is
      expect(ring.getAttribute('aria-valuemin')).toBe('0');
      expect(ring.getAttribute('aria-valuemax')).toBe('100');
      expect(ring.getAttribute('aria-valuenow')).toBe('100');
      await exiting;
      expect(ring.getAttribute('data-phase')).toBe('settled');
      expect(ring.hasAttribute('data-exiting')).toBe(true);
    });

    it('returns the same promise when exit is called again', () => {
      const ring = setup();

      expect(ring.exit()).toBe(ring.exit());
    });
  });
});
