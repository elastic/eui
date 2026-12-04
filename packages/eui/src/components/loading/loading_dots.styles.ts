/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { css } from '@emotion/react';

import { euiCanAnimate, logicalSizeCSS } from '../../global_styling';
import { UseEuiTheme } from '../../services';

const sizeStyle = (size: string) => css`
  ${logicalSizeCSS(size)}
  --loadingDotsSize: ${size};
  --loadingDotsScale: ${parseFloat(size) / 32};
`;

export const euiLoadingDotsStyles = ({ euiTheme }: UseEuiTheme) => {
  const { animation } = euiTheme;

  return {
    euiLoadingDots: css`
      --loadingDotsDotRest: ${euiTheme.colors.borderBasePlain};
      --loadingDotsDotOff: ${euiTheme.colors.borderBasePlain};
      --loadingDotsSpeedExtraFast: ${animation.extraFast};
      --loadingDotsSpeedFast: ${animation.fast};
      --loadingDotsSpeedNormal: ${animation.normal};
      --loadingDotsSpeedSlow: ${animation.slow};
      --loadingDotsSpeedExtraSlow: ${animation.extraSlow};
      --loadingDotsEaseResistance: ${animation.resistance};
      --loadingDotsEaseBounce: ${animation.bounce};

      position: relative;
      display: inline-block;
      flex-shrink: 0;
      vertical-align: middle;
      line-height: 0;

      .euiLoadingDots__logo,
      .euiLoadingDots__dots,
      .euiLoadingDots__layer {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        pointer-events: none;
      }

      .euiLoadingDots__logo {
        overflow: visible;
      }

      .euiLoadingDots__logo path {
        transform-box: fill-box;
        transform-origin: center;
        scale: 1;
        opacity: 1;

        ${euiCanAnimate} {
          transition: scale var(--loadingDotsSpeedSlow)
              var(--loadingDotsEaseBounce) var(--loadingDotsSpeedSlow),
            opacity var(--loadingDotsSpeedExtraFast) linear
              var(--loadingDotsSpeedSlow);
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
          transition: scale var(--loadingDotsSpeedNormal)
              var(--loadingDotsEaseResistance),
            opacity var(--loadingDotsSpeedExtraFast) linear
              var(--loadingDotsSpeedFast);
        }
      }

      .euiLoadingDots__dots {
        overflow: visible;
      }

      &.euiLoadingDots--elastic .euiLoadingDots__dot {
        fill: var(--loadingDotsDotRest);
        transform-box: fill-box;
        transform-origin: center;
        scale: 0;
        opacity: 0;

        ${euiCanAnimate} {
          transition: scale var(--loadingDotsSpeedFast)
              var(--loadingDotsEaseResistance) var(--dout, 0ms),
            opacity var(--loadingDotsSpeedFast) linear
              calc(var(--dout, 0ms) + var(--loadingDotsSpeedExtraFast)),
            fill var(--loadingDotsSpeedNormal) linear;
        }
      }

      &.euiLoadingDots--elastic .euiLoadingDots__dot--leaf {
        fill: var(--pc);
        scale: 0.6;
        translate: calc(var(--dx) * var(--loadingDotsScale) * 1px)
          calc(var(--dy) * var(--loadingDotsScale) * 1px);

        ${euiCanAnimate} {
          transition: translate var(--loadingDotsSpeedNormal)
              var(--loadingDotsEaseResistance) var(--loadingDotsSpeedExtraFast),
            scale var(--loadingDotsSpeedFast) var(--loadingDotsEaseResistance)
              var(--loadingDotsSpeedExtraSlow),
            opacity var(--loadingDotsSpeedExtraFast) linear
              var(--loadingDotsSpeedExtraSlow),
            fill var(--loadingDotsSpeedNormal) linear;
        }
      }

      &.euiLoadingDots--elastic[data-state='dots'] .euiLoadingDots__dot {
        scale: 1;
        opacity: 1;

        ${euiCanAnimate} {
          transition: scale var(--loadingDotsSpeedNormal)
              var(--loadingDotsEaseBounce) var(--din, 0ms),
            opacity var(--loadingDotsSpeedExtraFast) linear var(--din, 0ms),
            fill var(--loadingDotsSpeedSlow) var(--loadingDotsEaseResistance);
        }
      }

      &.euiLoadingDots--elastic[data-state='dots'] .euiLoadingDots__dot--leaf {
        fill: var(--loadingDotsDotRest);
        scale: 1;
        translate: 0 0;

        ${euiCanAnimate} {
          transition: translate var(--loadingDotsSpeedSlow)
              var(--loadingDotsEaseResistance)
              calc(
                var(--loadingDotsSpeedNormal) + var(--pk) *
                  var(--loadingDotsSpeedExtraFast) / 6
              ),
            scale var(--loadingDotsSpeedFast) var(--loadingDotsEaseResistance)
              var(--loadingDotsSpeedExtraFast),
            opacity var(--loadingDotsSpeedExtraFast) linear
              var(--loadingDotsSpeedFast),
            fill var(--loadingDotsSpeedSlow) var(--loadingDotsEaseResistance);
        }
      }

      /* A lit dot eases to its inline fill quickly, then fades back on release. */
      &.euiLoadingDots--elastic[data-state='dots']
        .euiLoadingDots__dot[data-lit='true'] {
        ${euiCanAnimate} {
          transition: scale var(--loadingDotsSpeedNormal)
              var(--loadingDotsEaseBounce) var(--din, 0ms),
            opacity var(--loadingDotsSpeedExtraFast) linear var(--din, 0ms),
            fill var(--loadingDotsSpeedFast) var(--loadingDotsEaseResistance);
        }
      }

      &.euiLoadingDots--elastic[data-state='dots']
        .euiLoadingDots__dot--leaf[data-lit='true'] {
        ${euiCanAnimate} {
          transition: translate var(--loadingDotsSpeedSlow)
              var(--loadingDotsEaseResistance)
              calc(
                var(--loadingDotsSpeedNormal) + var(--pk) *
                  var(--loadingDotsSpeedExtraFast) / 6
              ),
            scale var(--loadingDotsSpeedFast) var(--loadingDotsEaseResistance)
              var(--loadingDotsSpeedExtraFast),
            opacity var(--loadingDotsSpeedExtraFast) linear
              var(--loadingDotsSpeedFast),
            fill var(--loadingDotsSpeedFast) var(--loadingDotsEaseResistance);
        }
      }

      .euiLoadingDots__layer {
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 1;
        filter: blur(0);
        transform: scale(1);

        ${euiCanAnimate} {
          transition: opacity var(--loadingDotsSpeedNormal)
              var(--loadingDotsEaseBounce),
            filter var(--loadingDotsSpeedNormal) var(--loadingDotsEaseBounce),
            transform var(--loadingDotsSpeedNormal) var(--loadingDotsEaseBounce);
        }
      }

      .euiLoadingDots__layer > *,
      .euiLoadingDots__layer .euiAvatar {
        inline-size: var(--loadingDotsSize);
        block-size: var(--loadingDotsSize);
      }

      .euiLoadingDots__layer .euiAvatar {
        /* Same ratio as the motion reference, so initials fit the circle. */
        font-size: calc(var(--loadingDotsSize) * 0.42);
      }

      .euiLoadingDots__layer--hidden {
        opacity: 0;
        filter: blur(2px);
        transform: scale(0.6);
      }

      &.euiLoadingDots--default .euiLoadingDots__dot {
        fill: var(--loadingDotsDotOff);
        transform-box: fill-box;
        transform-origin: center;

        ${euiCanAnimate} {
          transition: fill var(--loadingDotsSpeedSlow)
            var(--loadingDotsEaseResistance);
        }
      }

      &.euiLoadingDots--default .euiLoadingDots__dot[data-lit='true'] {
        ${euiCanAnimate} {
          transition: fill var(--loadingDotsSpeedFast)
            var(--loadingDotsEaseResistance);
        }
      }
    `,
    m: sizeStyle(euiTheme.size.base),
    l: sizeStyle(euiTheme.size.l),
    xl: sizeStyle(euiTheme.size.xl),
  };
};
