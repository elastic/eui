/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, Ref, ReactNode } from 'react';
import classNames from 'classnames';

import {
  CommonProps,
  ExclusiveUnion,
  PropsForAnchor,
  PropsForButton,
} from '../common';

import { EuiDisabledProps } from '../../services/hooks/useEuiDisabledElement';
import {
  BUTTON_COLORS,
  useEuiButtonColorCSS,
  useEuiButtonFocusCSS,
  _EuiExtendedButtonColor,
} from '../../global_styling/mixins/_button';
import {
  EuiButtonDisplay,
  EuiButtonDisplayCommonProps,
} from './button_display/_button_display';
import { useEuiButtonCommonProps } from './use_button_common_props';

export const COLORS = BUTTON_COLORS;
export type EuiButtonColor = _EuiExtendedButtonColor;

export const SIZES = ['xs', 's', 'm'] as const;
export type EuiButtonSize = (typeof SIZES)[number];

interface BaseProps extends EuiDisabledProps {
  children?: ReactNode;
  /**
   * Fills the button with a solid color for more prominence.
   */
  fill?: boolean;
  /**
   * Color of the button, from the named color palette. Avoid `accent`, `warning`, `neutral` and `risk` on standalone buttons, as they exist to serve other components.
   */
  color?: EuiButtonColor;
  /**
   * Size of the button. Use `s` or `xs` in confined spaces. At `xs` the icon is always size `s`.
   */
  size?: EuiButtonSize;
}

export interface EuiButtonProps
  extends BaseProps,
    Omit<EuiButtonDisplayCommonProps, 'size'>,
    CommonProps {}

export type EuiButtonPropsForAnchor = PropsForAnchor<
  EuiButtonProps,
  {
    /**
     * Ref to the rendered anchor element.
     */
    buttonRef?: Ref<HTMLAnchorElement>;
  }
>;

// For some reason, Storybook doesn't parse `EuiButtonDisplayCommonProps` unless we include it here
export type EuiButtonPropsForButton = EuiButtonDisplayCommonProps &
  PropsForButton<
    EuiButtonProps,
    {
      /**
       * Ref to the rendered button element.
       */
      buttonRef?: Ref<HTMLButtonElement>;
    }
  >;

export type Props = ExclusiveUnion<
  EuiButtonPropsForAnchor,
  EuiButtonPropsForButton
>;

/**
 * EuiButton is largely responsible for providing relevant props
 * and the logic for element-specific attributes
 *
 * @example
 * ```tsx
 * <EuiButton>Button</EuiButton>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/button/|EuiButton documentation}
 * @see {@link https://eui.elastic.co/docs/components/button.md|EuiButton documentation as Markdown, for agents}
 */
export const EuiButton: FunctionComponent<Props> = ({
  className,
  buttonRef,
  size: _size = 'm',
  color: _color = 'primary',
  fill: _fill,
  isDisabled: _isDisabled,
  hasAriaDisabled: _hasAriaDisabled,
  fullWidth: _fullWidth,
  id,
  onClick: _onClick,
  isSelected: _isSelected,
  iconSize: _iconSize,
  ...rest
}) => {
  const {
    size,
    color,
    isDisabled,
    hasAriaDisabled,
    fullWidth,
    fill,
    isSelected,
    onClick,
  } = useEuiButtonCommonProps<EuiButtonSize, EuiButtonColor>({
    size: _size,
    color: _color,
    isDisabled: _isDisabled,
    hasAriaDisabled: _hasAriaDisabled,
    fullWidth: _fullWidth,
    fill: _fill,
    isSelected: _isSelected,
    href: rest.href,
    disabled: rest.disabled,
    isLoading: rest.isLoading,
    id,
    onClick: _onClick,
  });

  const buttonColorStyles = useEuiButtonColorCSS({
    display: fill ? 'fill' : 'base',
  })[isDisabled ? 'disabled' : color];

  const buttonFocusStyle = useEuiButtonFocusCSS();

  const classes = classNames('euiButton', className);
  const cssStyles = [buttonColorStyles, buttonFocusStyle];

  return (
    <EuiButtonDisplay
      ref={buttonRef}
      className={classes}
      css={cssStyles}
      size={size}
      iconSize={size === 'xs' ? 's' : _iconSize}
      isDisabled={isDisabled}
      hasAriaDisabled={hasAriaDisabled}
      fullWidth={fullWidth}
      {...rest}
      id={id}
      isSelected={isSelected}
      onClick={onClick}
    />
  );
};
EuiButton.displayName = 'EuiButton';
