/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { css, keyframes } from '@emotion/react';

import {
  euiCanAnimate,
  euiCantAnimate,
  logicalSizeCSS,
} from '../../../global_styling';
import { UseEuiTheme } from '../../../services';

import {
  EXIT_MS,
  PATH_LENGTH,
  PULSE_STEP_S,
  PULSE_BASE,
  SEGS,
  SETTLE_MS,
  SIZE_PX,
  TURN_PROPERTY,
} from './constants';
import { sweepStyles } from './loading_elastic_ring_sweep.styles';
import { scaled, scaledMs } from './utils';

const PULSE_CYCLE_S = PULSE_STEP_S * 5;

// ---------------------------------------------------------------------------
// Pulse: five registered numbers (see the component) hold the segment widths.
// One keyframes rule swells each in turn; the circles normalise to 360° in
// `calc()`.
// ---------------------------------------------------------------------------
export const pulseProperty = (segment: number) =>
  `--euiLoadingElasticRingW${segment}`;

// ---------------------------------------------------------------------------
// Pulse widths: the segments take turns swelling, in this order.
// ---------------------------------------------------------------------------
const PULSE_ORDER = [0, 2, 4, 1, 3];
const PULSE_PEAK = 3.2;

/** Swell envelope (0–1) for a segment, `x` steps after its turn started. */
const swell = (x: number) => {
  const rise = 0.7;
  const fall = 1.5;
  if (x < rise) return Math.pow(Math.sin(((Math.PI / 2) * x) / rise), 2);
  if (x < rise + fall)
    return Math.pow(Math.cos(((Math.PI / 2) * (x - rise)) / fall), 2);
  return 0;
};

/** Width weight of every segment at `progress` (0–1) through the pulse sequence. */
const pulseWeights = (progress: number) =>
  PULSE_BASE.map((base, segment) => {
    const turn = PULSE_ORDER.indexOf(segment);
    const x = (((progress * 5 - turn) % 5) + 5) % 5;
    return base * (1 + (PULSE_PEAK - 1) * swell(x));
  });

const pulseSum = `(${PULSE_BASE.map((_, i) => `var(${pulseProperty(i)})`).join(
  ' + '
)})`;

const pulseWidths = keyframes`${Array.from({ length: 41 }, (_, k) => {
  const progress = k / 40;
  const weights = pulseWeights(progress);

  return `${(progress * 100).toFixed(1)}% {
    ${weights
      .map((weight, i) => `${pulseProperty(i)}: ${weight.toFixed(2)};`)
      .join('\n')}
  }`;
}).join('\n')}`;

// The widths change the segment edges. An edge never moves backward on screen
// when the ring turns at least as fast as the fastest backward edge, so the turn
// speeds up during a swell. The turn over one cycle is a whole number of turns,
// so the loop is seamless.
const PULSE_STEPS = 160;
const PULSE_MARGIN_DEG_S = 4;

const interpolatedWeights = (progress: number) => {
  const position = progress * 40;
  const index = Math.min(Math.floor(position), 39);
  const from = pulseWeights(index / 40);
  const to = pulseWeights((index + 1) / 40);
  const mix = position - index;

  return from.map((weight, i) => weight + (to[i] - weight) * mix);
};

/** Interior edges of the ring in degrees (the first and last are fixed). */
const pulseEdges = (progress: number) => {
  const weights = interpolatedWeights(progress);
  const sum = weights.reduce((x, y) => x + y, 0);
  let total = 0;

  return weights.slice(0, -1).map((weight) => {
    total += weight;
    return (total * 360) / sum;
  });
};

const pulseSpin = (() => {
  const seconds = PULSE_CYCLE_S / PULSE_STEPS;
  const baseRate = 360 / PULSE_CYCLE_S;
  const rates = Array.from({ length: PULSE_STEPS }, (_, i) => {
    const now = pulseEdges(i / PULSE_STEPS);
    const next = pulseEdges((i + 1) / PULSE_STEPS);
    const fastestBackward = Math.max(
      0,
      ...now.map((edge, k) => (edge - next[k]) / seconds)
    );

    return Math.max(baseRate, fastestBackward + PULSE_MARGIN_DEG_S);
  });
  const total = rates.reduce((sum, rate) => sum + rate * seconds, 0);
  const scale = (Math.ceil(total / 360) * 360) / total;
  let angle = 0;

  return keyframes`${rates
    .map((rate, i) => {
      const stop = `${((i / PULSE_STEPS) * 100).toFixed(2)}% {
        transform: rotate(${angle.toFixed(2)}deg);
      }`;
      angle += rate * scale * seconds;
      return stop;
    })
    .join('\n')}
  100% {
    transform: rotate(${angle.toFixed(2)}deg);
  }`;
})();

// Pulse starts from the settled ring: the mix eases from the settled widths (0)
// to the pulse widths (1).
const PULSE_INTRO_S = 0.6;
export const MARK_PROPERTY = '--euiLoadingElasticRingMark';
export const PULSE_MIX_PROPERTY = '--euiLoadingElasticRingMix';
const pulseIntro = keyframes`
  from {
    ${PULSE_MIX_PROPERTY}: 0;
  }
  to {
    ${PULSE_MIX_PROPERTY}: 1;
  }
`;

const pulseCircle = (segment: number) => {
  const [start, end] = SEGS[segment];
  const before = PULSE_BASE.slice(0, segment)
    .map((_, i) => `var(${pulseProperty(i)})`)
    .join(' + ');
  const mix = `var(${PULSE_MIX_PROPERTY})`;
  // The pulse layout, then mixed with the settled one
  const length = `var(${pulseProperty(
    segment
  )}) * ${PATH_LENGTH} / ${pulseSum}`;
  const from =
    segment === 0 ? '0' : `(${before}) * ${PATH_LENGTH} / ${pulseSum}`;

  return css`
    stroke-dasharray: calc(${mix} * ${length} + (1 - ${mix}) * ${end - start})
      ${PATH_LENGTH};
    stroke-dashoffset: calc(-1 * (${mix} * ${from} + (1 - ${mix}) * ${start}));
  `;
};
const loadingElasticRingStyles = ({ euiTheme, colorMode }: UseEuiTheme) => ({
  sweep: sweepStyles,
  pulse: css`
    ${euiCanAnimate} {
      &[data-mode='pulse'] {
        .euiLoadingElasticRing__spin {
          animation: ${pulseSpin} ${scaled(PULSE_CYCLE_S)} linear infinite;
        }

        .euiLoadingElasticRing__segments {
          animation: ${pulseWidths} ${scaled(PULSE_CYCLE_S)} linear infinite,
            ${pulseIntro} ${scaled(PULSE_INTRO_S)} ease-in-out both;
        }
      }
    }

    &[data-mode='pulse'] {
      ${PULSE_BASE.map(
        (_, i) => css`
          .euiLoadingElasticRing__circle:nth-of-type(${i + 1}) {
            ${pulseCircle(i)}
          }
        `
      )}
    }
  `,
  euiLoadingElasticRing: css`
    position: relative;
    display: inline-block;
    line-height: 0;
    ${logicalSizeCSS(`${SIZE_PX}px`)}

    svg {
      display: block;
      overflow: visible;
    }

    .euiLoadingElasticRing__layer,
    .euiLoadingElasticRing__mark,
    .euiLoadingElasticRing__spin {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
    }

    .euiLoadingElasticRing__spin {
      transform-origin: 50% 50%;
    }

    /* The animated ring runs while loading and while settling (the component
       hands it over to transitions, see settle.ts). Once
       settled, the static ring takes over and the animated ring is removed. */
    .euiLoadingElasticRing__static {
      display: none;
    }

    &[data-phase='settled'] {
      .euiLoadingElasticRing__static {
        display: block;
      }

      .euiLoadingElasticRing__animated {
        display: none;
      }
    }

    /* Exiting, for pages that take the ring away themselves (see
       attachElasticRing): the ring and the mark fade together. */
    &[data-exiting] .euiLoadingElasticRing__layer,
    &[data-exiting] .euiLoadingElasticRing__mark {
      opacity: 0;
    }

    .euiLoadingElasticRing__layer,
    .euiLoadingElasticRing__mark {
      transition: opacity ${EXIT_MS}ms ease;
    }

    /* The settled layer is shown and told to exit in one go, so it needs a start
       to fade from. The selector must be as specific as the exiting rule above,
       or the start style resolves to its opacity of 0 and the ring does not fade. */
    &[data-exiting] .euiLoadingElasticRing__layer {
      /* stylelint-disable-next-line at-rule-no-unknown -- stylelint v15 does not know it, it does from v16.2.0 */
      @starting-style {
        opacity: 1;
      }
    }

    /* POC: same light/dark flip as .euiIcon__fillNegative on logo icons. The fill
       can be set from outside, for pages that have no theme. */
    .euiLoadingElasticRing__markFill {
      fill: var(
        ${MARK_PROPERTY},
        ${colorMode === 'DARK'
          ? euiTheme.colors.fullShade
          : euiTheme.colors.darkestShade}
      );
    }

    /* Reduced motion: no animated ring, just the settled one. */
    ${euiCantAnimate} {
      &[data-phase] .euiLoadingElasticRing__animated {
        display: none;
      }

      &[data-phase] .euiLoadingElasticRing__static {
        display: block;
      }
    }
  `,
  // The animations are handed over to transitions while settling. It comes after
  // the mode and base styles, so its rules win over the loop animations.
  settling: css`
    /* Settling: the animations are handed over to transitions (see
       settle.ts). Each piece eases to its settled pose. */
    &[data-settling] {
      ${SEGS.map(
        ([start, end], i) => css`
          .euiLoadingElasticRing__circle:nth-of-type(${i + 1}) {
            stroke-dasharray: ${end - start} ${PATH_LENGTH};
            stroke-dashoffset: -${start};
          }
        `
      )}

      .euiLoadingElasticRing__spin {
        animation: none;
        transform: rotate(var(${TURN_PROPERTY}));
        transition: transform ${scaledMs(SETTLE_MS)} ease-in-out;
      }

      .euiLoadingElasticRing__segments {
        animation: none;
      }

      .euiLoadingElasticRing__circle,
      .euiLoadingElasticRing__sweepMask {
        animation: none;
        transition: stroke-dasharray ${scaledMs(SETTLE_MS)} ease-in-out,
          stroke-dashoffset ${scaledMs(SETTLE_MS)} ease-in-out;
      }
    }
  `,
});

/**
 * Styles separated by mode which predefine the style order.
 * Used by the component and by the static asset build (`scripts/build-static-assets.js`).
 */
export const euiLoadingElasticRingStyles = (euiThemeContext: UseEuiTheme) => {
  const { sweep, pulse, euiLoadingElasticRing, settling } =
    loadingElasticRingStyles(euiThemeContext);

  return {
    sweep: [sweep, euiLoadingElasticRing, settling],
    pulse: [pulse, euiLoadingElasticRing, settling],
  };
};
