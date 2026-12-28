/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { useGeneratedHtmlId } from '../../services';
import {
  EuiFlyoutMenuDisplayMode,
  MENU_DISPLAY_ALWAYS,
  MENU_DISPLAY_AUTO,
  MIN_HISTORY_ITEMS,
} from './const';
import { EuiFlyoutMenuProps } from './flyout_menu';
import { useMemo } from 'react';
import classnames from 'classnames';

/**
 * @internal
 */
export interface UseEuiFlyoutMenu {
  flyoutMenuProps?: EuiFlyoutMenuProps;
  flyoutMenuDisplayMode: EuiFlyoutMenuDisplayMode;
  ariaLabelledBy?: string;
  /** Child flyouts never show the maximize button. */
  isChildFlyout?: boolean;
}

/**
 * Hook to manage flyout menu state and rendering logic.
 * Determines whether the menu should be rendered based on display mode
 * and menu content, and computes the appropriate aria-labelledby value.
 *
 * @internal
 */
export const useEuiFlyoutMenu = ({
  flyoutMenuProps: _flyoutMenuProps,
  flyoutMenuDisplayMode,
  ariaLabelledBy: _ariaLabelledBy,
  isChildFlyout = false,
}: UseEuiFlyoutMenu) => {
  const generatedMenuId = useGeneratedHtmlId();
  const { titleId: _titleId, ...flyoutMenuProps } = _flyoutMenuProps || {};
  const hasMenu = !!_flyoutMenuProps;

  const flyoutMenuId = useMemo(() => {
    if (!hasMenu) return undefined;
    return _titleId || generatedMenuId;
  }, [hasMenu, _titleId, generatedMenuId]);

  // Determine if the menu has any content
  // hasBackButton or hasHistory or hasLeadingActions or hasTrailingActions
  // or hasCustomActions (deprecated alias) or hasMaximizeButton or
  // hasVisibleTitle or hasPagination
  const effectiveTrailingActions =
    flyoutMenuProps.trailingActions !== undefined
      ? flyoutMenuProps.trailingActions
      : flyoutMenuProps.customActions;
  const menuHasContent =
    hasMenu &&
    (!!flyoutMenuProps.showBackButton ||
      (flyoutMenuProps.historyItems?.length ?? 0) >= MIN_HISTORY_ITEMS ||
      (flyoutMenuProps.leadingActions?.length ?? 0) > 0 ||
      (effectiveTrailingActions?.length ?? 0) > 0 ||
      (!!flyoutMenuProps.showMaximizeButton && !isChildFlyout) ||
      // Component defaults to hiding the title, so only explicit false means the title will be visible
      !!(flyoutMenuProps.title && flyoutMenuProps.hideTitle === false) ||
      !!(flyoutMenuProps.pagination && flyoutMenuProps.pagination.total >= 1));

  // Determine if the menu should be rendered based on the display mode and menu content
  const shouldRenderMenu = useMemo(() => {
    if (!hasMenu) return false;
    if (flyoutMenuDisplayMode === MENU_DISPLAY_ALWAYS) return true;
    if (flyoutMenuDisplayMode === MENU_DISPLAY_AUTO) return menuHasContent;
    return false;
  }, [hasMenu, flyoutMenuDisplayMode, menuHasContent]);

  // If the flyout menu renders a title, ensure the flyout has aria-labelledby referencing the menu's titleId
  const hasTitle = !!flyoutMenuProps.title;
  const ariaLabelledBy = useMemo(() => {
    if (flyoutMenuId && shouldRenderMenu && hasTitle) {
      return classnames(flyoutMenuId, _ariaLabelledBy);
    }
    return _ariaLabelledBy;
  }, [flyoutMenuId, _ariaLabelledBy, shouldRenderMenu, hasTitle]);

  return {
    flyoutMenuId,
    flyoutMenuProps,
    shouldRenderMenu,
    ariaLabelledBy,
  };
};
