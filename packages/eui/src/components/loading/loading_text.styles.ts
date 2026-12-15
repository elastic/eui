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
  highContrastModeStyles,
  preventForcedColors,
} from '../../global_styling';

const sweep = keyframes`
  from {
    background-position: 100% 0;
  }

  to {
    background-position: 0% 0;
  }
`;

export const euiLoadingTextStyles = (euiThemeContext: UseEuiTheme) => {
  const { euiTheme } = euiThemeContext;
  const sweepDuration = `calc(${euiTheme.animation.extraSlow} * 3)`;
  const gradient = (text: string, background: string) => `linear-gradient(
    90deg,
    ${text} calc(50% - var(--euiLoadingTextSpread)),
    color-mix(in oklab, ${text}, ${background} 35%) calc(50% - var(--euiLoadingTextSpread) * 0.5),
    color-mix(in oklab, ${text}, ${background} 70%) 50%,
    color-mix(in oklab, ${text}, ${background} 35%) calc(50% + var(--euiLoadingTextSpread) * 0.5),
    ${text} calc(50% + var(--euiLoadingTextSpread))
  )`;

  return {
    euiLoadingText: css`
      color: inherit;
    `,
    // Keeps a `p` or `div` as wide as its text, so the sweep crosses the text
    // and not the empty space after it
    fitContent: css`
      inline-size: fit-content;
    `,
    // The band stays about 3ch wide at any font size. The text itself is the gradient.
    loading: css`
      ${euiCanAnimate} {
        --euiLoadingTextSpread: calc(3ch + ${euiTheme.size.xxl});

        background-image: ${gradient(
          'currentColor',
          euiTheme.colors.textGhost
        )};
        background-repeat: no-repeat;
        background-size: calc(200% + var(--euiLoadingTextSpread) * 2) 100%;
        background-position: 100% 0;
        /* stylelint-disable-next-line property-no-vendor-prefix */
        -webkit-background-clip: text;
        background-clip: text;
        /* stylelint-disable-next-line property-no-vendor-prefix */
        -webkit-text-fill-color: transparent;

        animation: ${sweep} ${sweepDuration} linear infinite;

        [dir='rtl'] & {
          animation-direction: reverse;
        }

        /* Forced colors removes the gradient unless this opts out. Only system
        colors CanvasText and Canvas are used, so the sweep follows the forced-colors palette. */
        ${highContrastModeStyles(euiThemeContext, {
          forced: `
            ${preventForcedColors(euiThemeContext)}
            background-image: ${gradient('CanvasText', 'Canvas')};
          `,
        })}
      }
    `,
  };
};
