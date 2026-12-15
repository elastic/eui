/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, Ref, ButtonHTMLAttributes } from 'react';
import classNames from 'classnames';

import {
  CommonProps,
  ExclusiveUnion,
  PropsForAnchor,
  PropsForButton,
} from '../../common';
import {
  useEuiMemoizedStyles,
  getSecureRelForTarget,
  useCombinedRefs,
} from '../../../services';
import {
  EuiDisabledProps,
  useEuiDisabledElement,
} from '../../../services/hooks/useEuiDisabledElement';

import {
  useEuiButtonColorCSS,
  _EuiExtendedButtonColor,
} from '../../../global_styling/mixins/_button';
import {
  EuiButtonDisplayContent,
  EuiButtonDisplayContentProps,
  EuiButtonDisplayContentType,
} from '../button_display/_button_display_content';
import { useEuiButtonCommonProps } from '../use_button_common_props';
import { euiButtonEmptyStyles } from './button_empty.styles';

export const SIZES = ['xs', 's', 'm'] as const;
export type EuiButtonEmptySizes = (typeof SIZES)[number];

export const FLUSH_TYPES = ['left', 'right', 'both'] as const;
export type EuiButtonEmptyFlush = (typeof FLUSH_TYPES)[number];

/**
 * Extends EuiButtonContentProps which provides
 * `iconType`, `iconSide`, and `textProps`
 */
export interface CommonEuiButtonEmptyProps
  extends EuiButtonDisplayContentProps,
    EuiDisabledProps,
    CommonProps {
  /**
   * Sets the text color. `accent`, `warning`, `neutral` and `risk` exist for other components, so avoid them on standalone buttons.
   */
  color?: _EuiExtendedButtonColor;
  /**
   * Sets the button height, font size and padding. The `xs` size also forces a small icon.
   */
  size?: EuiButtonEmptySizes;
  /**
   * Removes the horizontal padding so the text lines up with the container edge. Underlines the text on hover and focus.
   */
  flush?: EuiButtonEmptyFlush;
  /**
   * Replaces the icon with a loading spinner and disables the button.
   */
  isLoading?: boolean;
  /**
   * Sets `aria-pressed` to create a toggle button. Only use when the visible text does not change between states. Not applied when `href` renders a link.
   */
  isSelected?: boolean;
  /**
   * Renders the button as a link (`<a>`). An unsafe or invalid URL, or a disabled button, renders a `<button>` instead.
   */
  href?: string;
  /**
   * Link target, for example `_blank`. Only applies to links rendered with `href`.
   */
  target?: string;
  /**
   * Link `rel` attribute. `noreferrer` is always added, and `noopener` is added for `_blank` targets.
   */
  rel?: string;
  /**
   * The native button `type`. Only applies when no `href` link is rendered.
   */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  /**
   * Ref to the underlying `<button>` or `<a>` element.
   */
  buttonRef?: Ref<HTMLButtonElement | HTMLAnchorElement>;
  /**
   * Object of props passed to the `<span>` wrapping the button's content
   */
  contentProps?: CommonProps & EuiButtonDisplayContentType;
}

export type EuiButtonEmptyPropsForAnchor =
  PropsForAnchor<CommonEuiButtonEmptyProps>;

export type EuiButtonEmptyPropsForButton =
  PropsForButton<CommonEuiButtonEmptyProps>;

export type EuiButtonEmptyProps = ExclusiveUnion<
  EuiButtonEmptyPropsForAnchor,
  EuiButtonEmptyPropsForButton
>;

/**
 * Low-prominence actions that should not compete with a primary or secondary action.
 *
 * @example
 * ```tsx
 * <EuiButtonEmpty>Tertiary action</EuiButtonEmpty>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/button-empty/|EuiButtonEmpty documentation}
 * @see {@link https://eui.elastic.co/docs/components/button-empty.md|EuiButtonEmpty documentation as Markdown, for agents}
 */
export const EuiButtonEmpty: FunctionComponent<EuiButtonEmptyProps> = ({
  children,
  className,
  iconType,
  iconSide = 'left',
  iconSize = 'm',
  color: _color = 'primary',
  size: _size = 'm',
  flush,
  isDisabled: _isDisabled,
  disabled,
  hasAriaDisabled: _hasAriaDisabled,
  isLoading,
  href,
  target,
  rel,
  type = 'button',
  buttonRef,
  contentProps,
  textProps,
  isSelected,
  ...rest
}) => {
  const { size, color, isDisabled, hasAriaDisabled } = useEuiButtonCommonProps<
    EuiButtonEmptySizes,
    _EuiExtendedButtonColor
  >({
    size: _size,
    color: _color,
    isDisabled: _isDisabled,
    hasAriaDisabled: _hasAriaDisabled,
    href,
    disabled,
    isLoading,
  });

  const { ref: disabledRef, ...disabledButtonProps } =
    useEuiDisabledElement<HTMLButtonElement>({
      isDisabled,
      hasAriaDisabled,
      onKeyDown: rest.onKeyDown,
    });

  const setCombinedRef = useCombinedRefs([disabledRef, buttonRef]);

  const buttonColorStyles = useEuiButtonColorCSS({
    display: 'empty',
  });

  const styles = useEuiMemoizedStyles(euiButtonEmptyStyles);
  const cssStyles = [
    styles.euiButtonEmpty,
    styles[size],
    buttonColorStyles[isDisabled ? 'disabled' : color],
    flush && styles.flush,
    flush && styles[flush],
    isDisabled && styles.isDisabled,
  ];

  const classes = classNames('euiButtonEmpty', className);

  const contentClassNames = classNames(
    'euiButtonEmpty__content',
    contentProps?.className
  );

  const textClassNames = classNames(
    'euiButtonEmpty__text',
    textProps && textProps.className
  );

  const innerNode = (
    <EuiButtonDisplayContent
      size={size}
      isDisabled={isDisabled}
      isLoading={isLoading}
      iconType={iconType}
      iconSide={iconSide}
      iconSize={size === 'xs' ? 's' : iconSize}
      textProps={
        textProps === false
          ? false
          : { ...textProps, className: textClassNames }
      }
      {...{ ...contentProps, className: contentClassNames }}
    >
      {children}
    </EuiButtonDisplayContent>
  );

  // <a> elements don't respect the `disabled` attribute. So if we're disabled, we'll just pretend
  // this is a button and piggyback off its disabled styles.
  if (href && !isDisabled) {
    const secureRel = getSecureRelForTarget({ href, target, rel });

    return (
      <a
        className={classes}
        css={cssStyles}
        href={href}
        target={target}
        rel={secureRel}
        ref={setCombinedRef as Ref<HTMLAnchorElement>}
        {...(rest as EuiButtonEmptyPropsForAnchor)}
      >
        {innerNode}
      </a>
    );
  }

  return (
    <button
      disabled={isDisabled}
      className={classes}
      css={cssStyles}
      type={type}
      ref={setCombinedRef as Ref<HTMLButtonElement>}
      aria-pressed={isSelected}
      {...(rest as EuiButtonEmptyPropsForButton)}
      {...disabledButtonProps}
    >
      {innerNode}
    </button>
  );
};
EuiButtonEmpty.displayName = 'EuiButtonEmpty';
