/**
 * Writes `packages/website/static/img/components/<slug>.png`, a 2:1 screenshot of
 * the first example of each component page, for the cards that link to it.
 *
 * Needs a running Storybook: `yarn workspace @elastic/eui storybook`.
 * Usage: node scripts/docs/render_card_images.mjs [slug ...]
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import { discoverDocs, parseDocument } from './export_codex.mjs';

const repoRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../..'
);
const { chromium } = createRequire(
  path.join(repoRoot, 'packages/eui/package.json')
)('playwright-core');

const STORYBOOK = process.env.STORYBOOK_URL ?? 'http://localhost:6006';
const OUT = path.join(repoRoot, 'packages/website/static/img/components');
const WIDTH = 640;
const HEIGHT = 320;
const PADDING = 24;
// small components are enlarged so they read in a card
const MAX_ZOOM = 2.5;
// backgroundBaseSubdued of the light theme, like the overview card images
const BACKGROUND = '#f6f9fc';

const only = new Set(process.argv.slice(2));
const pages = discoverDocs(repoRoot)
  .map((file) => {
    const { body, metadata } = parseDocument(
      fs.readFileSync(file, 'utf8'),
      file
    );
    const id = body.match(/<!--\s*eui-story\s+[^>]*?id="([^"]+)"/)?.[1];
    return { slug: metadata.slug, id };
  })
  .filter(({ slug, id }) => id && (!only.size || only.has(slug)));

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const failed = [];

for (const { slug, id } of pages) {
  const page = await browser.newPage({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1.5,
  });
  try {
    await page.goto(
      `${STORYBOOK}/iframe.html?id=${id}&viewMode=story&globals=colorMode:light`,
      { waitUntil: 'load', timeout: 60000 }
    );
    await page.waitForSelector('#storybook-root > *', { timeout: 30000 });
    await page.waitForTimeout(800);
    await page.evaluate(
      ({ background, padding, width, height, maxZoom }) => {
        const root = document.querySelector('#storybook-root');
        const style = document.createElement('style');
        style.textContent = `html,body{background:${background}!important;margin:0;overflow:hidden}
          body{display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;width:${width}px!important;height:${height}px!important}
          #storybook-root{padding:0!important;width:fit-content!important;height:fit-content!important;max-width:none!important}`;
        document.head.appendChild(style);
        const box = root.getBoundingClientRect();
        const zoom = Math.min(
          maxZoom,
          (width - 2 * padding) / Math.max(box.width, 1),
          (height - 2 * padding) / Math.max(box.height, 1)
        );
        root.style.zoom = String(zoom);
      },
      {
        background: BACKGROUND,
        padding: PADDING,
        width: WIDTH,
        height: HEIGHT,
        maxZoom: MAX_ZOOM,
      }
    );
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(OUT, `${slug}.png`) });
  } catch (error) {
    failed.push(`${slug} (${id}): ${String(error.message).slice(0, 80)}`);
  } finally {
    await page.close();
  }
}

await browser.close();
console.log(`${pages.length - failed.length} images written to ${OUT}`);
if (failed.length) console.log('failed:\n' + failed.join('\n'));
