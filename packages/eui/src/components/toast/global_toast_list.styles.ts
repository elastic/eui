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
  euiMaxBreakpoint,
  euiMinBreakpoint,
  euiScrollBarStyles,
  logicalCSS,
  logicalCSSWithFallback,
  logicalSizeCSS,
} from '../../global_styling';
import { UseEuiTheme } from '../../services';

export const euiGlobalToastListStyles = (euiThemeContext: UseEuiTheme) => {
  const { euiTheme } = euiThemeContext;
  const euiToastWidth = euiTheme.base * 27.5; // 440px -> results in 360px toast width

  // 500ms * 2. Height, lift, and fade share one curve so the pile fans open together.
  const stackHoverTransition = `calc(${euiTheme.animation.extraSlow} * 2) ${euiTheme.animation.resistance}`;
  // 250ms * 3. Cards drop into a gap after a close. Hover keeps the slower curve.
  const stackSettleTransition = `calc(${euiTheme.animation.normal} * 3) ${euiTheme.animation.resistance}`;

  const showNotificationBadge = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
  `;

  return {
    /**
     * 1. Allow list to expand as items are added, but cap it at the screen height.
     * 2. Allow some padding for shadow
     */
    // Base
    euiGlobalToastList: css`
      ${euiScrollBarStyles(euiThemeContext)}
      display: flex;
      flex-direction: column;
      align-items: stretch;
      position: fixed;
      z-index: ${euiTheme.levels.toast};
      ${logicalCSS('bottom', 0)}
      ${logicalCSS('width', `${euiToastWidth}px`)} /* 2 */
      ${logicalCSS('max-height', '100vh')} /* 1 */
      ${logicalCSSWithFallback('overflow-y', 'auto')}

      /* Hide the scrollbar entirely */
      scrollbar-width: none;

      &::-webkit-scrollbar {
        ${logicalSizeCSS(0, 0)}
      }

      /* Pause the toast progress bar animation while the user hovers the list */
      &:hover .euiToastDecor::before,
      &:focus-within .euiToastDecor::before {
        animation-play-state: paused;
      }

      /* The top and bottom padding give height to the list creating a dead-zone effect
         when there's no toasts in the list, meaning you can't click anything beneath it.
         Only add the padding if there's content. */
      &:not(:empty) {
        ${logicalCSS('padding-left', euiTheme.size.base)}
        ${logicalCSS('padding-right', euiTheme.size.base)}
        ${logicalCSS('padding-vertical', euiTheme.size.base)}
      }

      ${euiMaxBreakpoint(euiThemeContext, 'm')} {
        &:not(:empty) {
          ${logicalCSS('left', 0)}
          ${logicalCSS('width', '100%')} /* 1 */
        }
      }
    `,
    content: css`
      position: relative;
    `,
    /**
     * Toasts share this box and are anchored to its bottom edge.
     * Hover grows the box with the same timing as each toast's fan-out.
     */
    stack: css`
      position: relative;

      &:not(:last-child) {
        ${logicalCSS('margin-bottom', euiTheme.size.base)}
      }

      ${euiCanAnimate} {
        transition: height ${stackHoverTransition};
      }
    `,
    stackItem: {
      /**
       * Stays overflow visible. The flat list gives the shadow room in its
       * padding; this shell must not become a second clipping box.
       */
      item: css`
        position: absolute;
        transform-origin: bottom center;
        overflow: visible;
        ${logicalCSS('bottom', 0)}
        ${logicalCSS('left', 0)}
        ${logicalCSS('right', 0)}

        ${euiCanAnimate} {
          transition: transform ${stackHoverTransition},
            height ${stackHoverTransition}, opacity ${stackHoverTransition};
        }
      `,
      /* translateY only. Height and opacity stay on the hover timing. */
      settle: css`
        ${euiCanAnimate} {
          transition: transform ${stackSettleTransition},
            height ${stackHoverTransition}, opacity ${stackHoverTransition};
        }
      `,
      /**
       * Crops a taller card to the stack slot. The xs shadow is drawn on this
       * box: an element's own box-shadow is not clipped by its overflow, while
       * the toast's shadow would be, because the toast is inside the crop.
       */
      clip: css`
        ${logicalCSS('height', '100%')}
        border-radius: ${euiTheme.border.radius.panel};
        overflow: hidden;
        box-shadow: ${euiTheme.shadows.xs.down};
      `,
      measure: css`
        ${logicalCSS('height', 'auto')}
      `,
    },
    notificationBadge: {
      notificationBadge: css`
        position: absolute;
        inset-block-start: -${euiTheme.size.s};
        inset-inline-start: -${euiTheme.size.s};
        /* Above the toast highlight bar, which is levels.content + 2.
           Named levels jump from content (0) to flyout (1000); this offset
           only competes inside the toast shell. */
        z-index: ${Number(euiTheme.levels.content) + 3};

        ${euiCanAnimate} {
          /* initial fade-in animation on mount; uses \`animation.normal\` to sync it with the toast animation */
          animation: ${euiTheme.animation.normal} ${showNotificationBadge}
            ${euiTheme.animation.resistance};

          /* fade-out animation when a toast is dismissed. Uses \`animation.fast\` to be snappier */
          transition: opacity ${euiTheme.animation.fast};
        }
      `,
      hasFadeOut: css`
        opacity: 0;
      `,
    },
    // Variants
    right: css`
      &:not(:empty) {
        ${logicalCSS('right', 0)};

        ${euiMinBreakpoint(euiThemeContext, 'm')} {
          ${logicalCSS('padding-left', `${euiTheme.base * 4}px`)}/* 2 */
        }
      }
    `,
    left: css`
      &:not(:empty) {
        ${logicalCSS('left', 0)};

        ${euiMinBreakpoint(euiThemeContext, 'm')} {
          ${logicalCSS('padding-right', `${euiTheme.base * 4}px`)}/* 2 */
        }
      }
    `,
    euiGlobalToastListDismissButton: css`
      position: sticky;
      ${logicalCSS('bottom', '0%')}
    `,
  };
};

export const euiGlobalToastListItemStyles = ({ euiTheme }: UseEuiTheme) => {
  const euiShowToast = keyframes`
  from {
    transform: translateY(${euiTheme.size.l}) scale(.9);
    opacity: 0;
  }

  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
`;
  return {
    // Base
    euiGlobalToastListItem: css`
      flex-shrink: 0;
      ${logicalCSS('margin-bottom', euiTheme.size.base)}
      animation: ${euiTheme.animation.normal} ${euiShowToast}
        ${euiTheme.animation.resistance};
      opacity: 1;

      &:first-child {
        /* justify-content: flex-end interferes with overflowing content,
           so we'll use this to push items to the bottom instead. */
        ${logicalCSS('margin-top', 'auto')}
      }

      &:last-child {
        ${logicalCSS('margin-bottom', 0)}
      }
    `,
    // Grouped toasts fan out with the stack. They do not play their own entrance,
    // and list-item margins must not shift the absolute position.
    noEntrance: css`
      animation: none;
      ${logicalCSS('margin-vertical', 0)}
      ${logicalCSS('margin-horizontal', 0)}
    `,
    // States
    dismissed: css`
      transition: opacity ${euiTheme.animation.normal};
      opacity: 0;
    `,
  };
};
