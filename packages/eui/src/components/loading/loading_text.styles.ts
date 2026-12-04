/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { css, keyframes } from '@emotion/react';

import { UseEuiTheme } from '../../services';
import { euiCanAnimate } from '../../global_styling';

const sweep = keyframes`
  from {
    background-position: 100% 0;
  }

  to {
    background-position: 0% 0;
  }
`;

export const euiLoadingTextStyles = ({ euiTheme }: UseEuiTheme) => {
  const sweepDuration = `calc(${euiTheme.animation.extraSlow} * 3)`;
  const highlight = `color-mix(in oklab, currentColor, ${euiTheme.colors.textGhost} 70%)`;
  const edge = `color-mix(in oklab, currentColor, ${euiTheme.colors.textGhost} 35%)`;

  return {
    euiLoadingText: css`
      color: inherit;
    `,
    // The band stays about 3ch wide at any font size. The text itself is the gradient.
    loading: css`
      ${euiCanAnimate} {
        --euiLoadingTextSpread: calc(3ch + ${euiTheme.size.xxl});

        background-image: linear-gradient(
          90deg,
          currentColor calc(50% - var(--euiLoadingTextSpread)),
          ${edge} calc(50% - var(--euiLoadingTextSpread) * 0.5),
          ${highlight} 50%,
          ${edge} calc(50% + var(--euiLoadingTextSpread) * 0.5),
          currentColor calc(50% + var(--euiLoadingTextSpread))
        );
        background-repeat: no-repeat;
        background-size: calc(200% + var(--euiLoadingTextSpread) * 2) 100%;
        background-position: 100% 0;
        /* stylelint-disable-next-line property-no-vendor-prefix */
        -webkit-background-clip: text;
        background-clip: text;
        /* stylelint-disable-next-line property-no-vendor-prefix */
        -webkit-text-fill-color: transparent;

        animation: ${sweep} ${sweepDuration} linear infinite;
      }

      @media (forced-colors: active) {
        background-image: none;
        animation: none;
        /* stylelint-disable-next-line property-no-vendor-prefix */
        -webkit-text-fill-color: currentColor;
      }
    `,
  };
};
