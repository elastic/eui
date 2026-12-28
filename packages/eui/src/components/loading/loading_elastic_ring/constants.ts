/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { ELASTIC_COLORS } from '../_elastic_colors';

/** Rendered size in CSS px; matches the 120 viewBox, so 1 unit = 1px. */
export const SIZE_PX = 120;
export const VIEWBOX_SIZE = 120;
/** Ring stroke width in px. */
export const THICKNESS_PX = 4;
/** Ring radius (viewBox units). */
export const R = 55.5;
/** Centre mark rendered size in px. */
// POC: needs design input — mark bumped ~33% (was 36)
export const MARK_PX = 48;
/** Approximate axis-aligned size of the mark path in the 120 viewBox. */
export const MARK_PATH_VIEWBOX_SIZE = 36;
export const MARK_SCALE = MARK_PX / MARK_PATH_VIEWBOX_SIZE;
/** Path of the centre mark, in the 120×120 viewBox. */
// Rounded to 3 decimals: the path is in a 120 unit viewBox, so it is invisible
export const MARK_PATH =
  'M60.637 42.368C62.872 41.749 65.252 41.914 67.38 42.839C69.51 43.765 71.26 45.392 72.338 47.449C73.418 49.509 73.765 51.877 73.32 54.16C74.695 54.659 75.882 55.571 76.718 56.77C77.556 57.971 78.004 59.401 78 60.866C77.993 62.337 77.536 63.77 76.692 64.975C75.85 66.177 74.66 67.092 73.282 67.597C73.684 68.7 73.717 69.903 73.378 71.027C73.039 72.151 72.345 73.135 71.4 73.832C70.457 74.525 69.313 74.893 68.142 74.878C66.97 74.863 65.835 74.467 64.909 73.749C63.661 75.5 61.888 76.809 59.847 77.486C57.808 78.163 55.606 78.171 53.562 77.512C51.515 76.85 49.732 75.555 48.47 73.813C47.205 72.069 46.525 69.969 46.527 67.814C46.527 67.163 46.587 66.514 46.707 65.874C45.325 65.379 44.13 64.466 43.288 63.263C42.445 62.057 41.995 60.619 42 59.147C42.008 57.677 42.464 56.243 43.309 55.039C44.152 53.837 45.343 52.922 46.723 52.418C46.316 51.314 46.277 50.108 46.613 48.98C46.95 47.853 47.643 46.866 48.588 46.166C49.532 45.469 50.679 45.099 51.853 45.113C53.026 45.127 54.164 45.524 55.091 46.244C56.443 44.357 58.4 42.989 60.637 42.368ZM47.999 65.88L48 65.882C47.751 67.107 47.761 68.371 48.029 69.592C48.298 70.813 48.819 71.964 49.56 72.972C50.689 74.508 52.283 75.641 54.105 76.204C55.925 76.766 57.877 76.728 59.674 76.096C61.473 75.461 63.021 74.266 64.091 72.686L65.402 65.822L63.653 62.464L55.744 58.852L47.999 65.88ZM65.483 72.686C66.218 73.257 67.122 73.568 68.053 73.569C68.739 73.567 69.415 73.4 70.022 73.081C70.63 72.762 71.151 72.3 71.541 71.736C71.934 71.171 72.185 70.52 72.273 69.838C72.362 69.156 72.285 68.462 72.049 67.816L66.648 66.551L65.483 72.686ZM65.004 62.107L66.579 65.134L72.52 66.526C73.706 66.125 74.737 65.362 75.469 64.346C76.202 63.328 76.601 62.106 76.608 60.852C76.608 59.642 76.241 58.462 75.556 57.466C74.871 56.471 73.9 55.707 72.772 55.278L65.004 62.107ZM47.481 53.491C46.313 53.878 45.292 54.618 44.562 55.608C43.829 56.6 43.42 57.794 43.392 59.027C43.363 60.26 43.716 61.472 44.402 62.497C45.087 63.521 46.071 64.308 47.22 64.747L54.795 57.884L53.405 54.902L47.481 53.491ZM65.896 43.862C64.084 43.299 62.138 43.333 60.347 43.959C58.553 44.586 57.007 45.772 55.937 47.342L54.616 54.224L56.153 57.509L56.152 57.511L64.03 61.123L71.98 54.133C72.095 53.556 72.152 52.97 72.15 52.382C72.151 50.478 71.544 48.624 70.418 47.09C69.294 45.558 67.709 44.427 65.896 43.862ZM51.984 46.458C51.064 46.453 50.167 46.747 49.428 47.295C48.688 47.846 48.146 48.62 47.88 49.503C47.614 50.386 47.639 51.331 47.951 52.198L47.949 52.2L53.349 53.479L54.532 47.321C53.798 46.766 52.905 46.463 51.984 46.458Z';

/**
 * Ring segments are drawn with `pathLength="360"`, so dash units are degrees:
 * `stroke-dasharray: <length> 360; stroke-dashoffset: -<start>`.
 */
export const PATH_LENGTH = 360;

/** Static design: [startDeg, endDeg] clockwise from 3 o'clock (SVG circle default). */
export const SEGS: Array<[number, number]> = [
  [0, 72],
  [72, 201.6],
  [201.6, 239],
  [239, 289],
  [289, 360],
];
export const SEG_COLORS = [
  ELASTIC_COLORS.yellow,
  ELASTIC_COLORS.mint,
  ELASTIC_COLORS.blue,
  ELASTIC_COLORS.coral,
  ELASTIC_COLORS.pink,
];

// POC: speeds not public API
/** One sweep cycle (draw on, hold, erase) in seconds. */
export const SWEEP_CYCLE_S = 2.2;
/** One pulse step in seconds. Five steps make a full pulse sequence. */
export const PULSE_STEP_S = 0.76;
/** Crossfade between the animated and the settled ring. */

// ---------------------------------------------------------------------------
// Deterministic layouts. The animation used to be random every cycle; a seeded
// sequence looks the same and renders the same on every mount.
// ---------------------------------------------------------------------------

const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Which segment leads each sweep cycle (never the previous or the one before it). */
const SWEEP_LEADS = [0, 2, 4, 1, 3];

/**
 * Per sweep cycle: start and width (deg) of every segment. The lead segment
 * starts at 0 and takes the biggest share, the other four share the rest.
 */
export const SWEEP_LAYOUTS = (() => {
  const random = mulberry32(7);

  return SWEEP_LEADS.map((lead) => {
    const ratios = [0, 1, 2, 3].map(() => 0.4 + random() * 1.4);
    const total = ratios.reduce((a, b) => a + b, 0);
    const widths: number[] = [];
    const starts: number[] = [];

    widths[lead] = 186;
    ratios.forEach((ratio, k) => {
      widths[(lead + 1 + k) % 5] = (ratio / total) * 174;
    });

    let position = 0;
    for (let k = 0; k < 5; k++) {
      const index = (lead + k) % 5;
      starts[index] = position;
      position += widths[index];
    }

    return { widths, starts };
  });
})();

type SweepArrangement = { widths: number[]; starts: number[] };

/**
 * The arrangements of the segments of the sweep, one per cycle. The first is the
 * settled ring, so a ring that resumes from it keeps its colors.
 */
export const SWEEP_ARRANGEMENTS: SweepArrangement[] = SWEEP_LAYOUTS.map(
  (layout, i) =>
    i === 0
      ? {
          widths: SEGS.map(([start, end]) => end - start),
          starts: SEGS.map(([start]) => start),
        }
      : layout
);

/** Resting width weights (normalised to 360 in CSS). */
export const PULSE_BASE = SEGS.map(([a, b]) => (b - a + 72) / 2);

// ---------------------------------------------------------------------------
// Settle and speed. The styles, the settle script and the stories use these.
// ---------------------------------------------------------------------------

/** Duration of the settle. */
export const SETTLE_MS = 600;
/** Duration of the fade when a page takes the ring away (`exit()`). */
export const EXIT_MS = 250;
/** The angle of the ring when it has settled, set as a custom property. */
export const TURN_PROPERTY = '--euiLoadingElasticRingTurn';

// POC, for testing only: set `--euiLoadingElasticRingSlowdown: 4` on the ring, or
// on a parent, to run the loop and the settle four times slower. The fade of
// `exit()` does not scale. Remove it when the design is done.
export const SLOWDOWN_PROPERTY = '--euiLoadingElasticRingSlowdown';
