/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */
import { css, keyframes } from '@emotion/react';
import {
  _EuiThemeSize,
  euiCanAnimate,
  logicalSizeCSS,
} from '../../global_styling';
import { highContrastModeStyles } from '../../global_styling/functions/high_contrast';
import { UseEuiTheme } from '../../services';
import { EuiLoadingSpinnerSize } from './loading_spinner';

export const ARC_COLOR_PROPERTY = '--euiLoadingSpinnerArc';
export const TRACK_COLOR_PROPERTY = '--euiLoadingSpinnerTrack';

/** Arc length per half, in degrees.
 * Should be long enough that the clip edge at the join
 * cuts the arc and not its round end, and short enough that its far
 * end stays clear of the other half's clip edge.
 */
export const ARC_LENGTH = 150;
export const ARC_START = 135;
const JOIN_ANGLE = 270;

const _spinnerTurn = keyframes`
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
`;

/**
 * Rotation of a half-ring, used by both independently, so the arc grows and shrinks.
 * At the ends the arc starts at the join: it has left its clip box except for
 * its round cap, so the caps form a single dot and the spinner is never empty.
 *
 * NOTE: We only use `transform` and `scale`, to keep the animation on
 * the compositor, animation on the main thread would stall under load.
 */
const _spinnerHalf = keyframes`
  from {
    transform: rotate(${JOIN_ANGLE - ARC_START}deg);
  }
  50% {
    transform: rotate(8deg);
  }
  to {
    transform: rotate(${JOIN_ANGLE - ARC_START}deg);
  }
`;

const spinnerSizes: {
  [size in EuiLoadingSpinnerSize]: _EuiThemeSize;
} = {
  s: 'm',
  m: 'base',
  l: 'l',
  xl: 'xl',
  xxl: 'xxl',
};

/** Length of one grow-and-shrink cycle, in multiples of `animation.extraSlow` */
const CYCLE_MULTIPLE = 3;
/** Rotation speed */
const TURNS_PER_CYCLE = 1.75;
const RING_WEIGHT = 2;
const RING_WEIGHT_SMALL = RING_WEIGHT * 1.2;
const TRACK_COLOR_MIX = { light: 18, dark: 24, highContrast: 50 };

export const euiLoadingSpinnerStyles = (euiThemeContext: UseEuiTheme) => {
  const { euiTheme, colorMode, highContrastMode } = euiThemeContext;
  const { extraSlow } = euiTheme.animation;
  const cycle = `calc(${extraSlow} * ${CYCLE_MULTIPLE})`;
  const turn = `calc(${cycle} / ${TURNS_PER_CYCLE})`;

  const trackMix = highContrastMode
    ? TRACK_COLOR_MIX.highContrast
    : colorMode === 'DARK'
    ? TRACK_COLOR_MIX.dark
    : TRACK_COLOR_MIX.light;

  const sizeCSS = (size: EuiLoadingSpinnerSize) => {
    const dimension = euiTheme.size[spinnerSizes[size]];

    return `
      ${logicalSizeCSS(dimension, dimension)}
      --euiLoadingSpinnerWeight: ${
        size === 's' ? RING_WEIGHT_SMALL : RING_WEIGHT
      };
    `;
  };

  return {
    euiLoadingSpinner: css`
      position: relative;
      flex-shrink: 0; /* Ensures it never scales down below its intended size */
      display: inline-flex;
      direction: ltr;

      ${euiCanAnimate} {
        animation: ${_spinnerTurn} ${turn} linear infinite;
      }
    `,
    // Shows one half of the ring. The right half mirrors the left.
    clip: css`
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      inline-size: 50%;
      overflow: hidden;

      /* Place the box on the right and mirror the ring inside it. Mirroring the
      box (a transform) makes the browser anti-alias its clip edge separately,
      which leaves a hairline at the join at some zoom levels. */
      &:last-of-type {
        inset-inline-start: 50%;

        > svg {
          inset-inline-start: -100%;
          scale: -1 1;
        }
      }
    `,
    arc: css`
      position: absolute;
      inset-block: 0;
      inset-inline-start: 0;
      overflow: visible;
      fill: none;
      stroke-width: var(--euiLoadingSpinnerWeight);
      /* Rest pose, without motion */
      transform: rotate(60deg);

      /* The ring must be exactly twice as wide as its clip box, or it is off
      center and wobbles. Uses increased specificity to protect against too broad
      descendant svg rules. */
      && {
        inline-size: 200%;
        block-size: 100%;
      }

      ${euiCanAnimate} {
        animation: ${_spinnerHalf} ${cycle} linear infinite;
      }

      .euiLoadingSpinner__arc {
        stroke: var(${ARC_COLOR_PROPERTY}, currentColor);
        stroke-linecap: round;
      }

      .euiLoadingSpinner__track {
        stroke: var(
          ${TRACK_COLOR_PROPERTY},
          color-mix(
            in srgb,
            var(${ARC_COLOR_PROPERTY}, currentColor) ${trackMix}%,
            transparent
          )
        );
      }

      ${highContrastModeStyles(euiThemeContext, {
        forced: `
          .euiLoadingSpinner__arc {
            stroke: currentColor;
          }

          .euiLoadingSpinner__track {
            stroke: transparent;
          }
        `,
      })}
    `,

    // Sizes
    s: css`
      ${sizeCSS('s')}
    `,
    m: css`
      ${sizeCSS('m')}
    `,
    l: css`
      ${sizeCSS('l')}
    `,
    xl: css`
      ${sizeCSS('xl')}
    `,
    xxl: css`
      ${sizeCSS('xxl')}
    `,
  };
};
