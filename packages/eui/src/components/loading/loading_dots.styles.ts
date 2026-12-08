/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { css, keyframes } from '@emotion/react';

import { UseEuiTheme } from '../../services';
import {
  euiCanAnimate,
  euiCantAnimate,
  logicalSizeCSS,
  mathWithUnits,
} from '../../global_styling';
import { highContrastModeStyles } from '../../global_styling/functions/high_contrast';

// Each dot blips once per loop, with its own color, duration and offset
// Only runs on the dot grid.
const twinkle = keyframes`
  0%,
  68%,
  100% {
    fill: var(--euiLoadingDotsColor);
    stroke: var(--euiLoadingDotsStroke, transparent);
  }

  76%,
  84% {
    fill: var(--euiLoadingDotsTwinkleFill);
    stroke: transparent;
  }
`;

// Same blip twice per cycle, for the 4 middle dots (`isCenter`), so the middle
// of the grid doesn't sit unlit for too long.
const twinkleTwice = keyframes`
  0%,
  18%,
  50%,
  68%,
  100% {
    fill: var(--euiLoadingDotsColor);
    stroke: var(--euiLoadingDotsStroke, transparent);
  }

  26%,
  34%,
  76%,
  84% {
    fill: var(--euiLoadingDotsTwinkleFill);
    stroke: transparent;
  }
`;

// Size of the SVG viewBox, matching the Elastic logo icon.
export const VIEW_BOX_SIZE = 32;

const sizeStyle = (size: string) => css`
  ${logicalSizeCSS(size)}
  --euiLoadingDotsSize: ${size};
  --euiLoadingDotsScale: ${parseFloat(size) / VIEW_BOX_SIZE};

  /* Avatar font size relative to loader size */
  .euiAvatar {
    font-size: ${mathWithUnits(size, (x) => x * 0.42)};
  }
`;

export const euiLoadingDotsStyles = (euiThemeContext: UseEuiTheme) => {
  const { euiTheme, colorMode } = euiThemeContext;
  const { animation } = euiTheme;

  const delayOut = `calc(${animation.extraFast} / 2)`;
  const highContrastStyles = highContrastModeStyles(euiThemeContext, {
    preferred: `
      --euiLoadingDotsColor: transparent;
      --euiLoadingDotsStroke: ${euiTheme.colors.textDisabled};
      --euiLoadingDotsTwinkleFill: ${
        colorMode === 'DARK'
          ? euiTheme.colors.textGhost
          : euiTheme.colors.textInk
      };

      .euiLoadingDots[data-state='dots'] & {
        stroke: var(--euiLoadingDotsStroke);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
        /* Short fade */
        animation-timing-function: ${animation.resistance};
      }
    `,
  });

  return {
    euiLoadingDots: css`
      --euiLoadingDotsColor: ${euiTheme.colors.borderBasePlain};

      /* Increase dot color contrast as no twinkle is visible */
      ${euiCantAnimate} {
        --euiLoadingDotsColor: ${euiTheme.colors.textSubdued};
      }

      position: relative;
      display: inline-block;
      flex-shrink: 0;
      vertical-align: middle;
      line-height: 0;

      .euiLoadingDots__progress,
      .euiLoadingDots__logo,
      .euiLoadingDots__dots {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
      }

      .euiLoadingDots__logo path {
        transform-box: fill-box;
        transform-origin: center;
        scale: 1;
        opacity: 1;

        ${euiCanAnimate} {
          transition: scale ${animation.slow} ${animation.bounce}
              ${animation.slow},
            opacity ${animation.extraFast} linear ${animation.slow};
        }
      }

      &[data-state='dots'] .euiLoadingDots__logo path {
        opacity: 0;

        &:nth-of-type(1) {
          scale: 0.432;
        }

        &:nth-of-type(2) {
          scale: 0.664;
        }

        &:nth-of-type(3) {
          scale: 0.441;
        }

        &:nth-of-type(4) {
          scale: 0.662;
        }

        &:nth-of-type(5) {
          scale: 0.289;
        }

        &:nth-of-type(6) {
          scale: 0.296;
        }

        ${euiCanAnimate} {
          transition: scale ${animation.normal} ${animation.resistance},
            opacity ${animation.extraFast} linear ${animation.fast};
        }
      }

      /* Decorative. The progress wrapper must not set pointer-events, 
      because the content layer inherits it */
      .euiLoadingDots__logo,
      .euiLoadingDots__dots {
        overflow: visible;
        pointer-events: none;
      }
    `,
    dot: {
      dot: css`
        fill: var(--euiLoadingDotsColor);

        .euiLoadingDots[data-state='dots'] & {
          ${euiCanAnimate} {
            animation: ${twinkle} var(--euiLoadingDotsTwinkleDuration) linear
              var(--euiLoadingDotsTwinkleDelay) infinite;
          }
        }
      `,
      center: css`
        .euiLoadingDots[data-state='dots'] & {
          ${euiCanAnimate} {
            animation-name: ${twinkleTwice};
          }
        }
      `,
      default: css`
        --euiLoadingDotsTwinkleFill: ${euiTheme.colors.textSubdued};

        ${highContrastStyles}
      `,
      elastic: css`
        --euiLoadingDotsTwinkleFill: var(--euiLoadingDotsTwinkleColor);

        ${highContrastStyles}
        transform-box: fill-box;
        transform-origin: center;
        scale: 0;
        opacity: 0;

        ${euiCanAnimate} {
          transition: scale ${animation.fast} ${animation.resistance}
              ${delayOut},
            opacity ${animation.fast} linear
              calc(${delayOut} + ${animation.extraFast}),
            fill ${animation.normal} linear;
        }

        .euiLoadingDots[data-state='dots'] & {
          scale: 1;
          opacity: 1;

          ${euiCanAnimate} {
            transition: scale ${animation.normal} ${animation.bounce}
                ${animation.slow},
              opacity ${animation.extraFast} linear ${animation.slow},
              fill ${animation.slow} ${animation.resistance};
          }
        }
      `,
      leaf: css`
        fill: var(--euiLoadingDotsLogoColor);
        scale: 0.6;
        translate: calc(
            var(--euiLoadingDotsLogoOffsetX) * var(--euiLoadingDotsScale) * 1px
          )
          calc(
            var(--euiLoadingDotsLogoOffsetY) * var(--euiLoadingDotsScale) * 1px
          );

        ${euiCanAnimate} {
          transition: translate ${animation.normal} ${animation.resistance}
              ${animation.extraFast},
            scale ${animation.fast} ${animation.resistance}
              ${animation.extraSlow},
            opacity ${animation.extraFast} linear ${animation.extraSlow},
            fill ${animation.normal} linear;
        }

        .euiLoadingDots[data-state='dots'] & {
          fill: var(--euiLoadingDotsColor);
          scale: 1;
          translate: 0 0;

          ${euiCanAnimate} {
            transition: translate ${animation.slow} ${animation.resistance}
                calc(
                  ${animation.normal} + var(--euiLoadingDotsLogoIndex) *
                    ${animation.extraFast} / 6
                ),
              scale ${animation.fast} ${animation.resistance}
                ${animation.extraFast},
              opacity ${animation.extraFast} linear ${animation.fast},
              fill ${animation.slow} ${animation.resistance};
          }
        }
      `,
    },
    layer: {
      layer: css`
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 1;
        filter: blur(0);
        transform: scale(1);

        ${euiCanAnimate} {
          transition: opacity ${animation.normal} ${animation.bounce},
            filter ${animation.normal} ${animation.bounce},
            transform ${animation.normal} ${animation.bounce};
        }

        > *,
        .euiAvatar {
          inline-size: var(--euiLoadingDotsSize);
          block-size: var(--euiLoadingDotsSize);
        }
      `,
      hidden: css`
        pointer-events: none;
        opacity: 0;
        filter: blur(${euiTheme.size.xxs});
        transform: scale(0.6);
      `,
    },
    m: sizeStyle(euiTheme.size.base),
    l: sizeStyle(euiTheme.size.l),
    xl: sizeStyle(euiTheme.size.xl),
  };
};
