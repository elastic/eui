/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { HTMLAttributes, MouseEventHandler } from 'react';

import {
  EuiButtonIconPropsForAnchor,
  EuiButtonIconPropsForButton,
  EuiButtonProps,
} from '../../button';
import { CommonProps, DataAttributeProps, PropsForAnchor } from '../../common';
import { EuiToolTipProps } from '../../tool_tip';
import type { IconType } from '../../icon';

export type EuiFlyoutMenuBackButtonProps = Pick<
  PropsForAnchor<EuiButtonProps>,
  'aria-label' | 'data-test-subj' | 'onClick'
>;

/**
 * History item for the flyout menu history popover
 */
export interface EuiFlyoutHistoryItem {
  /**
   * Title for the history item
   */
  title: string;
  /**
   * An optional icon to display next to the session title in the history menu
   */
  iconType?: IconType;
  /**
   * onClick handler for the history item
   */
  onClick: () => void;
}

/**
 * Pagination configuration for the flyout menu
 */
export interface EuiFlyoutMenuPagination {
  /**
   * Zero-based index of the currently displayed item
   */
  currentIndex: number;
  /**
   * Total number of items
   */
  total: number;
  /**
   * Called when the user clicks the Previous button
   */
  onPrevious: () => void;
  /**
   * Called when the user clicks the Next button
   */
  onNext: () => void;
  /**
   * Called when the user clicks the First button, to jump to the beginning.
   */
  onFirst?: () => void;
  /**
   * Called when the user clicks the Last button, which jumps to the end.
   */
  onLast?: () => void;
}

/**
 * Custom action item for the flyout menu component
 * @deprecated Use `EuiFlyoutMenuAction` with the `trailingActions` prop instead.
 */
export interface EuiFlyoutMenuCustomAction extends DataAttributeProps {
  iconType: string;
  onClick: () => void;
  'aria-label': string;
}

/**
 * The menu bar sets these props itself so every action looks the same.
 */
type EuiFlyoutMenuOwnedActionProps =
  | 'color'
  | 'size'
  | 'display'
  | 'iconSize'
  | 'isSelected';

type EuiFlyoutMenuActionProps = DataAttributeProps & {
  /**
   * Accessible name of the icon-only action button.
   */
  'aria-label': string;
  /**
   * Called when the user clicks the action button.
   */
  onClick?: MouseEventHandler<HTMLElement>;
  /**
   * Tooltip text shown on hover or focus.
   * When the action is disabled, also set `hasAriaDisabled`. This keeps
   * the button focusable so the tooltip remains reachable.
   */
  toolTipContent?: EuiToolTipProps['content'];
  /**
   * Optional props to pass to the underlying {@link EuiToolTip}.
   * Only used when `toolTipContent` is also provided.
   */
  toolTipProps?: Partial<Omit<EuiToolTipProps, 'content' | 'children'>>;
};

/**
 * An action item for the `leadingActions` or `trailingActions` slots of the flyout menu.
 *
 * Accepts any {@link EuiButtonIcon} prop except those the menu bar sets itself.
 */
export type EuiFlyoutMenuAction =
  | (Omit<
      EuiButtonIconPropsForAnchor,
      EuiFlyoutMenuOwnedActionProps | 'aria-label' | 'children' | 'onClick'
    > &
      EuiFlyoutMenuActionProps)
  | (Omit<
      EuiButtonIconPropsForButton,
      EuiFlyoutMenuOwnedActionProps | 'aria-label' | 'children' | 'onClick'
    > &
      EuiFlyoutMenuActionProps);

/**
 * Props for EuiFlyoutMenu
 */
export type EuiFlyoutMenuProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    /**
     * Sets the `id` of the title element, so you can point `aria-labelledby` of the flyout at it (for example `aria-labelledby` on `EuiFlyout` set to the same value).
     */
    titleId?: string;
    /**
     * Title for the menu component. In a managed flyout context, the title is used to indicate the flyout session for history navigation.
     */
    title?: React.ReactNode;
    /**
     * Icon shown next to this flyout's title in the history popover. Only used in managed session flyouts.
     */
    iconType?: IconType;
    /**
     * Hides the title in the `EuiFlyoutMenu`.
     * @default true
     * @deprecated Use `EuiFlyoutHeader` for visible titles instead.
     * `hideTitle` is still honored but may be removed in a future major version.
     */
    hideTitle?: boolean;
    /**
     * Removes the close button from the menu bar.
     * @default false
     */
    hideCloseButton?: boolean;
    /**
     * Shows a back button at the start of the menu bar. Not shown while `pagination` is set. Managed flyouts set it from the session history.
     * @default false
     */
    showBackButton?: boolean;
    /**
     * Shows a maximize/restore button in the trailing actions. A maximized
     * flyout fills the width of its container, leaving room for an open child
     * flyout. Child flyouts never show the button.
     * @default false
     */
    showMaximizeButton?: boolean;
    /**
     * Called with the new state each time the flyout is maximized or restored.
     */
    onMaximizeChange?: (isMaximized: boolean) => void;
    /**
     * Sets `onClick`, `aria-label` and `data-test-subj` on the back button. Managed flyouts replace this with their own back navigation.
     */
    backButtonProps?: EuiFlyoutMenuBackButtonProps;
    /**
     * List of history items for the history popover, ordered most-recent-first.
     * Index 0 is the page the back button navigates to. Not shown if there is
     * just a single item.
     */
    historyItems?: EuiFlyoutHistoryItem[];
    /**
     * List of action items rendered at the start (inline-start) of the menu bar.
     */
    leadingActions?: EuiFlyoutMenuAction[];
    /**
     * List of action items rendered at the end (inline-end) of the menu bar.
     */
    trailingActions?: EuiFlyoutMenuAction[];
    /**
     * Icon-button actions rendered at the end of the menu bar, before the close button.
     * @deprecated Use `trailingActions` instead. If both are supplied, `trailingActions` takes precedence.
     */
    customActions?: EuiFlyoutMenuCustomAction[];
    /**
     * Enables Prev/Next navigation controls and a position counter in the menu bar.
     * Pagination replaces back/history navigation in the left menu slot.
     */
    pagination?: EuiFlyoutMenuPagination;
  };

/**
 * Maximize state that `EuiFlyout` passes to its menu. Not part of the public
 * `flyoutMenuProps`.
 * @internal
 */
export interface EuiFlyoutMenuMaximizeState {
  /**
   * Whether the flyout is currently maximized. Switches the button between the maximize and restore icons and labels.
   */
  isMaximized?: boolean;
  /**
   * Whether the maximize button can be shown. Needs `showMaximizeButton` and a flyout that is not a child flyout.
   */
  canMaximize?: boolean;
  /**
   * Called when the user clicks the maximize or restore button.
   */
  onToggleMaximize?: () => void;
}
