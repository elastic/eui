/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { css } from '@emotion/react';

import {
  euiCanAnimate,
  euiOutline,
  logicalCSS,
  mathWithUnits,
} from '../../../global_styling';
import { UseEuiTheme } from '../../../services';
import type { EuiAvatarSize } from '../avatar';
import { euiAvatarSizes } from '../avatar.styles';

const OVERLAP_RATIO = 0.3;

export const euiAvatarGroupOverlapAmount = (
  euiThemeContext: UseEuiTheme,
  size: EuiAvatarSize
) => {
  const diameter = euiAvatarSizes(euiThemeContext)[size];

  return mathWithUnits(diameter, (x) => x * OVERLAP_RATIO);
};

export const euiAvatarGroupStyles = (euiThemeContext: UseEuiTheme) => {
  const { euiTheme } = euiThemeContext;
  const ringWidth = euiTheme.size.xxs;
  const collapsedWidth =
    'calc(var(--euiAvatarGroup-size) + (var(--euiAvatarGroup-count) - 1) * (var(--euiAvatarGroup-size) - var(--euiAvatarGroup-overlap)))';

  return {
    euiAvatarGroup: css`
      display: inline-block;
      position: relative;
      vertical-align: middle;
      flex-shrink: 0;
      isolation: isolate;
      ${logicalCSS('height', 'var(--euiAvatarGroup-size)')}
      ${logicalCSS('width', collapsedWidth)}
      ${logicalCSS('min-width', collapsedWidth)}
    `,
    smallAvatars: css`
      .euiAvatar--s {
        font-size: ${mathWithUnits(euiTheme.size.m, (x) => x * 0.85)};
      }
    `,
    overlapped: css`
      /* Ring so overlapping avatars stay distinct on panel backgrounds */
      .euiAvatar {
        box-shadow: 0 0 0 ${ringWidth} ${euiTheme.colors.backgroundBasePlain};
      }
    `,
    isExpandable: css`
      .euiAvatarGroup__body {
        position: absolute;
        ${logicalCSS('left', 0)}
        ${logicalCSS('top', 0)}
      }

      ${euiCanAnimate} {
        .euiAvatarGroup__item {
          transition: margin-inline-start ${euiTheme.animation.fast} ease-in-out;
        }
      }
    `,
    expandOnInteraction: css`
      &:hover,
      &:focus-visible,
      &:has(:focus-visible) {
        z-index: ${Number(euiTheme.levels.content) + 1};

        .euiAvatarGroup__item:not(:first-child) {
          ${logicalCSS('margin-left', euiTheme.size.xxs)}
        }
      }
    `,
    isFocusable: css`
      /* The expanded body overflows the group, so the ring goes on the body */
      &:focus {
        outline: none;
      }

      &:focus-visible .euiAvatarGroup__body {
        ${euiOutline(euiThemeContext, 'outset')}
        border-radius: ${euiTheme.border.radius.control};
      }
    `,
    euiAvatarGroup__body: css`
      display: flex;
      flex-direction: row;
      align-items: center;
      flex-wrap: nowrap;
    `,
    euiAvatarGroup__item: css`
      display: inline-flex;
      position: relative;
      /* Preserve the overlap order on hover. */
      z-index: calc(var(--euiAvatarGroup-count) - var(--euiAvatarGroup-index));

      &:not(:first-child) {
        ${logicalCSS(
          'margin-left',
          'calc(-1 * var(--euiAvatarGroup-overlap, 0px))'
        )}
      }
    `,
    euiAvatarGroup__surplus: css`
      padding-inline: ${euiTheme.size.xxs};
      font-variant-numeric: tabular-nums;
    `,
  };
};
