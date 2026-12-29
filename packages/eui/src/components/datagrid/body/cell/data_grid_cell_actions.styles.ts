/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { css, keyframes } from '@emotion/react';

import { UseEuiTheme } from '../../../../services';
import {
  euiCanAnimate,
  euiDisabledSelector,
  logicalCSS,
  logicalSizeCSS,
  mathWithUnits,
} from '../../../../global_styling';
import { highContrastModeStyles } from '../../../../global_styling/functions/high_contrast';

import { euiDataGridVariables } from '../../data_grid.styles';
import {
  euiDataGridCellOutlineStyles,
  euiDataGridCellOutlineSelectors,
} from './data_grid_cell.styles';

export const euiDataGridCellActionsStyles = (euiThemeContext: UseEuiTheme) => {
  const { euiTheme } = euiThemeContext;
  const { levels } = euiDataGridVariables(euiThemeContext);
  const borderWidth = euiTheme.border.width.thin;

  const cellOutline = euiDataGridCellOutlineStyles(euiThemeContext);
  const { actions: cellSelectors } = euiDataGridCellOutlineSelectors(
    '.euiDataGridRowCell'
  );

  return {
    euiDataGridRowCell__actionsWrapper: css`
      position: absolute;
      ${logicalCSS('left', 0)}
      ${logicalCSS('bottom', '100%')}

      /* Sit below sticky column headers */
      z-index: ${levels.stickyHeader - 1};

      /* Increase non-visible hover zone, to reduce UX friction for
       * users mousing from the cell diagonally over to the actions */
      ${cellSelectors.hoverZone} &,
      &.euiDataGridRowCell__actionsWrapper--hoverZone {
        ${logicalCSS('min-width', '50%')}
        ${logicalCSS('padding-right', euiTheme.size.base)}
      }

      &.euiDataGridRowCell__actionsWrapper--below {
        position: fixed;
        ${logicalCSS('top', 0)}
        ${logicalCSS('bottom', 'auto')}
        /* JS positions this wrapper with physical viewport coordinates,
         * so anchor it physically to avoid stretching in RTL */
        ${/* eslint-disable-next-line local/css-logical-properties */ ''}
        left: 0;
        ${/* eslint-disable-next-line local/css-logical-properties */ ''}
        right: auto;
        z-index: ${levels.stickyHeader + 1};
      }
    `,

    euiDataGridRowCell__popoverAnchor: css`
      position: absolute;
      ${logicalCSS('top', 0)}
      ${logicalCSS('left', 0)}
      pointer-events: none;
    `,

    euiDataGridRowCell__actions: css`
      position: relative;
      display: flex;
      gap: ${euiTheme.size.xxs};
      ${logicalCSS('width', 'fit-content')}
      padding-inline: ${euiTheme.size.xxs};
      ${logicalCSS('margin-bottom', `-${borderWidth}`)}

      background-color: ${cellOutline.focusColor};
      color: ${euiTheme.colors.emptyShade};
      border: ${borderWidth} solid ${cellOutline.focusColor};
      border-radius: ${cellOutline.borderRadius};
      ${logicalCSS('border-bottom-left-radius', 0)}

      /* Visual trickery - fill in the gap between the cell outline border-radius & the actions */
      &::after {
        content: '';
        position: absolute;
        ${logicalCSS('top', '100%')}
        ${logicalCSS('left', `-${borderWidth}`)}
        ${logicalSizeCSS(mathWithUnits(borderWidth, (x) => x * 2))}
        background-color: inherit;
      }

      &.euiDataGridRowCell__actions--below {
        ${logicalCSS('margin-bottom', 0)}
        ${logicalCSS('margin-top', 0)}
        border-radius: ${cellOutline.borderRadius};
        ${logicalCSS('border-top-left-radius', 0)}

        &::after {
          ${logicalCSS('top', 'auto')}
          ${logicalCSS('bottom', '100%')}
        }
      }

      /* When hovered and not focused, cell actions should match the gray focus outline */
      ${cellSelectors.hoverColor} &,
      .euiDataGridRowCell__actionsWrapper--below:not(:focus-within)
        &.euiDataGridRowCell__actions--hoverColor {
        background-color: ${cellOutline.hoverColor};
        border-color: ${cellOutline.hoverColor};
      }

      &.euiDataGridRowCell__actions--marked {
        background-color: ${cellOutline.markedColor};
        border-color: ${cellOutline.markedColor};
      }

      ${euiCanAnimate} {
        transform: scaleY(0);
        transform-origin: bottom;

        &.euiDataGridRowCell__actions--below {
          transform-origin: top;
        }

        ${cellSelectors.showAnimation} &,
        &.euiDataGridRowCell__actions--showAnimation {
          animation-duration: ${euiTheme.animation.fast};
          animation-name: ${slideOpen};
          animation-iteration-count: 1;
          animation-fill-mode: forwards;
        }

        /* Delay the actions showing on hover only, show instantly otherwise */
        ${cellSelectors.hoverAnimation} &,
        &.euiDataGridRowCell__actions--hoverAnimation {
          animation-delay: ${euiTheme.animation.slow};
        }
      }
    `,

    euiDataGridRowCell__actionButtonIcon: css`
      ${logicalCSS('width', euiTheme.size.base)}
      ${logicalCSS(
        'height',
        mathWithUnits([euiTheme.size.base, euiTheme.size.xs], (x, y) => x + y)
      )}
      border-radius: 0;

      /* stylelint-disable declaration-no-important */
      &,
      & svg {
        background-color: transparent !important;
      }

      /* Force all cell action buttons to match EUI colors unless disabled */
      &:not(${euiDisabledSelector}),
      &:not(${euiDisabledSelector}) svg {
        color: currentColor !important;
        fill: currentColor !important;
      }
      /* stylelint-enable declaration-no-important */

      /* Remove button borders in high contrast mode */
      ${highContrastModeStyles(euiThemeContext, {
        preferred: 'border: none;',
      })}
    `,
  };
};

const slideOpen = keyframes`
  from { transform: scaleY(0); }
  to { transform: scaleY(1); }
`;
