/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, useContext } from 'react';
import classNames from 'classnames';

import { EuiDisabledProps, useEuiMemoizedStyles } from '../../../services';
import { EuiPopover } from '../../popover';
import { EuiToolTip, EuiToolTipProps } from '../../tool_tip';
import { EuiButton, Props as EuiButtonProps } from '../button';
import { isButtonDisabled } from '../button_display/_button_display';
import { EuiButtonIcon } from '../button_icon';
import { type Props as EuiButtonIconProps } from '../button_icon/button_icon';
import { euiSplitButtonActionStyles } from './split_button.styles';
import { EuiSplitButtonContext } from './split_button_context';

type EuiSplitButtonAction<T> = T & {
  /**
   * Wraps the action in an `EuiToolTip` with these props.
   */
  tooltipProps?: Partial<Omit<EuiToolTipProps, 'children'>>;
};

export type EuiSplitButtonActionPrimaryProps = EuiDisabledProps &
  EuiSplitButtonAction<EuiButtonProps | EuiButtonIconProps> & {
    /**
     * Renders an `EuiButtonIcon` instead of an `EuiButton`. Needs `iconType` and `aria-label`.
     */
    isIconOnly?: boolean;
  };

export type EuiSplitButtonActionSecondaryProps = EuiDisabledProps &
  EuiSplitButtonAction<EuiButtonIconProps> & {
    /**
     * Wraps the action in an `EuiPopover` with these props, and sets its `button` for you. Fixes the icon to `chevronSingleDown`.
     */
    popoverProps?: Omit<EuiPopover['props'], 'button'>;
  };

/**
 * The first action of an `EuiSplitButton`. Renders an `EuiButton`, or an `EuiButtonIcon` with `isIconOnly`.
 * The parent sets `size`, `color`, `fill` and `hasAriaDisabled`. Setting `isDisabled` or `isLoading` on either the parent or the action applies.
 *
 * @see {@link https://eui.elastic.co/docs/components/split-button/|EuiSplitButtonActionPrimary documentation}
 * @see {@link https://eui.elastic.co/docs/components/split-button.md|EuiSplitButtonActionPrimary documentation as Markdown, for agents}
 */
export const EuiSplitButtonActionPrimary: FunctionComponent<
  EuiSplitButtonActionPrimaryProps
> = ({ className, isIconOnly, tooltipProps, ...rest }) => {
  const { fill, isDisabled, isLoading, size, ...sharedRest } = useContext(
    EuiSplitButtonContext
  );
  const _isDisabled = !!isDisabled || isButtonDisabled(rest);
  const _isLoading = !!isLoading || !!rest.isLoading;
  const display = (fill ? 'fill' : 'base') as EuiButtonIconProps['display'];

  const classes = classNames('euiSplitButtonActionPrimary', className);
  const styles = useEuiMemoizedStyles(euiSplitButtonActionStyles);

  const actionProps = {
    ...rest,
    ...sharedRest,
    size,
    isDisabled: _isDisabled,
    isLoading: _isLoading,
    css: [styles[size].euiSplitButtonActionPrimary],
    className: classes,
  };

  const actionButtonProps = {
    ...actionProps,
    fill,
  } as EuiButtonProps;

  const actionIconProps = {
    ...actionProps,
    display,
  } as EuiButtonIconProps;

  const button = isIconOnly ? (
    <EuiButtonIcon {...actionIconProps} />
  ) : (
    <EuiButton {...actionButtonProps} />
  );

  return tooltipProps ? (
    <EuiToolTip {...tooltipProps}>{button}</EuiToolTip>
  ) : (
    button
  );
};

/**
 * The second action of an `EuiSplitButton`, rendered as an `EuiButtonIcon`, often a menu trigger.
 * The parent sets `size`, `color`, `fill` and `hasAriaDisabled`. Setting `isDisabled` or `isLoading` on either the parent or the action applies.
 *
 * @see {@link https://eui.elastic.co/docs/components/split-button/|EuiSplitButtonActionSecondary documentation}
 * @see {@link https://eui.elastic.co/docs/components/split-button.md|EuiSplitButtonActionSecondary documentation as Markdown, for agents}
 */
export const EuiSplitButtonActionSecondary: FunctionComponent<
  EuiSplitButtonActionSecondaryProps
> = ({ className, popoverProps, tooltipProps, ...rest }) => {
  const { fill, isDisabled, isLoading, size, ...sharedRest } = useContext(
    EuiSplitButtonContext
  );

  const _isDisabled = !!isDisabled || isButtonDisabled(rest);
  const _isLoading = !!isLoading || !!rest.isLoading;
  const display = (fill ? 'fill' : 'base') as EuiButtonIconProps['display'];

  const classes = classNames('euiSplitButtonActionSecondary', className);
  const styles = useEuiMemoizedStyles(euiSplitButtonActionStyles);

  const actionProps = {
    ...rest,
    ...sharedRest,
    size,
    display,
    // enforce chevronSingleDown icon when a popover is rendered
    iconType: popoverProps != null ? 'chevronSingleDown' : rest.iconType,
    isDisabled: _isDisabled,
    isLoading: _isLoading,
    css: [styles[size].euiSplitButtonActionSecondary],
    className: classes,
  };

  const button = <EuiButtonIcon {...actionProps} />;
  const action = tooltipProps ? (
    <EuiToolTip {...tooltipProps}>{button}</EuiToolTip>
  ) : (
    button
  );

  return popoverProps ? (
    <EuiPopover anchorPosition="downCenter" {...popoverProps} button={action} />
  ) : (
    action
  );
};
