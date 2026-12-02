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
  --agenticSize: ${size};
  --agenticScale: ${parseFloat(size) / 32};
`;

export const euiAgenticLoaderStyles = ({ euiTheme }: UseEuiTheme) => {
  const { animation } = euiTheme;

  return {
    euiAgenticLoader: css`
      --agenticDotRest: ${euiTheme.colors.borderBasePlain};
      --agenticDotOff: ${euiTheme.colors.borderBasePlain};
      --agenticSpeedExtraFast: ${animation.extraFast};
      --agenticSpeedFast: ${animation.fast};
      --agenticSpeedNormal: ${animation.normal};
      --agenticSpeedSlow: ${animation.slow};
      --agenticSpeedExtraSlow: ${animation.extraSlow};
      --agenticEaseResistance: ${animation.resistance};
      --agenticEaseBounce: ${animation.bounce};

      position: relative;
      display: inline-block;
      flex-shrink: 0;
      vertical-align: middle;
      line-height: 0;

      .euiAgenticLoader__logo,
      .euiAgenticLoader__dots,
      .euiAgenticLoader__layer {
        position: absolute;
        inset: 0;
        inline-size: 100%;
        block-size: 100%;
        pointer-events: none;
      }

      .euiAgenticLoader__logo {
        overflow: visible;
      }

      .euiAgenticLoader__logo path {
        transform-box: fill-box;
        transform-origin: center;
        scale: 1;
        opacity: 1;

        ${euiCanAnimate} {
          transition: scale var(--agenticSpeedSlow) var(--agenticEaseBounce)
              var(--agenticSpeedSlow),
            opacity var(--agenticSpeedExtraFast) linear var(--agenticSpeedSlow);
        }
      }

      &[data-state='dots'] .euiAgenticLoader__logo path {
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
          transition: scale var(--agenticSpeedNormal)
              var(--agenticEaseResistance),
            opacity var(--agenticSpeedExtraFast) linear var(--agenticSpeedFast);
        }
      }

      .euiAgenticLoader__dots {
        overflow: visible;
      }

      &.euiAgenticLoader--elastic .euiAgenticLoader__dot {
        fill: var(--agenticDotRest);
        transform-box: fill-box;
        transform-origin: center;
        scale: 0;
        opacity: 0;

        ${euiCanAnimate} {
          transition: scale var(--agenticSpeedFast) var(--agenticEaseResistance)
              var(--dout, 0ms),
            opacity var(--agenticSpeedFast) linear
              calc(var(--dout, 0ms) + var(--agenticSpeedExtraFast)),
            fill var(--agenticSpeedNormal) linear;
        }
      }

      &.euiAgenticLoader--elastic .euiAgenticLoader__dot--leaf {
        fill: var(--pc);
        scale: 0.6;
        translate: calc(var(--dx) * var(--agenticScale) * 1px)
          calc(var(--dy) * var(--agenticScale) * 1px);

        ${euiCanAnimate} {
          transition: translate var(--agenticSpeedNormal)
              var(--agenticEaseResistance) var(--agenticSpeedExtraFast),
            scale var(--agenticSpeedFast) var(--agenticEaseResistance)
              var(--agenticSpeedExtraSlow),
            opacity var(--agenticSpeedExtraFast) linear
              var(--agenticSpeedExtraSlow),
            fill var(--agenticSpeedNormal) linear;
        }
      }

      &.euiAgenticLoader--elastic[data-state='dots'] .euiAgenticLoader__dot {
        scale: 1;
        opacity: 1;

        ${euiCanAnimate} {
          transition: scale var(--agenticSpeedNormal) var(--agenticEaseBounce)
              var(--din, 0ms),
            opacity var(--agenticSpeedExtraFast) linear var(--din, 0ms),
            fill var(--agenticSpeedSlow) var(--agenticEaseResistance);
        }
      }

      &.euiAgenticLoader--elastic[data-state='dots']
        .euiAgenticLoader__dot--leaf {
        fill: var(--agenticDotRest);
        scale: 1;
        translate: 0 0;

        ${euiCanAnimate} {
          transition: translate var(--agenticSpeedSlow)
              var(--agenticEaseResistance)
              calc(
                var(--agenticSpeedNormal) + var(--pk) *
                  var(--agenticSpeedExtraFast) / 6
              ),
            scale var(--agenticSpeedFast) var(--agenticEaseResistance)
              var(--agenticSpeedExtraFast),
            opacity var(--agenticSpeedExtraFast) linear var(--agenticSpeedFast),
            fill var(--agenticSpeedSlow) var(--agenticEaseResistance);
        }
      }

      /* A lit dot eases to its inline fill quickly, then fades back on release. */
      &.euiAgenticLoader--elastic[data-state='dots']
        .euiAgenticLoader__dot[data-lit='true'] {
        ${euiCanAnimate} {
          transition: scale var(--agenticSpeedNormal) var(--agenticEaseBounce)
              var(--din, 0ms),
            opacity var(--agenticSpeedExtraFast) linear var(--din, 0ms),
            fill var(--agenticSpeedFast) var(--agenticEaseResistance);
        }
      }

      &.euiAgenticLoader--elastic[data-state='dots']
        .euiAgenticLoader__dot--leaf[data-lit='true'] {
        ${euiCanAnimate} {
          transition: translate var(--agenticSpeedSlow)
              var(--agenticEaseResistance)
              calc(
                var(--agenticSpeedNormal) + var(--pk) *
                  var(--agenticSpeedExtraFast) / 6
              ),
            scale var(--agenticSpeedFast) var(--agenticEaseResistance)
              var(--agenticSpeedExtraFast),
            opacity var(--agenticSpeedExtraFast) linear var(--agenticSpeedFast),
            fill var(--agenticSpeedFast) var(--agenticEaseResistance);
        }
      }

      .euiAgenticLoader__layer {
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 1;
        filter: blur(0);
        transform: scale(1);

        ${euiCanAnimate} {
          transition: opacity var(--agenticSpeedNormal) var(--agenticEaseBounce),
            filter var(--agenticSpeedNormal) var(--agenticEaseBounce),
            transform var(--agenticSpeedNormal) var(--agenticEaseBounce);
        }
      }

      .euiAgenticLoader__layer > *,
      .euiAgenticLoader__layer .euiAvatar {
        inline-size: var(--agenticSize);
        block-size: var(--agenticSize);
      }

      .euiAgenticLoader__layer .euiAvatar {
        /* Same ratio as the motion reference, so initials fit the circle. */
        font-size: calc(var(--agenticSize) * 0.42);
      }

      .euiAgenticLoader__layer--hidden {
        opacity: 0;
        filter: blur(2px);
        transform: scale(0.6);
      }

      &.euiAgenticLoader--default .euiAgenticLoader__dot {
        fill: var(--agenticDotOff);
        transform-box: fill-box;
        transform-origin: center;

        ${euiCanAnimate} {
          transition: fill var(--agenticSpeedSlow) var(--agenticEaseResistance);
        }
      }

      &.euiAgenticLoader--default .euiAgenticLoader__dot[data-lit='true'] {
        ${euiCanAnimate} {
          transition: fill var(--agenticSpeedFast) var(--agenticEaseResistance);
        }
      }
    `,
    m: sizeStyle(euiTheme.size.base),
    l: sizeStyle(euiTheme.size.l),
    xl: sizeStyle(euiTheme.size.xl),
  };
};
