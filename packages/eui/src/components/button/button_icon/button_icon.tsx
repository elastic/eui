/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  FunctionComponent,
  Ref,
} from 'react';
import classNames from 'classnames';

import {
  getSecureRelForTarget,
  useCombinedRefs,
  useEuiMemoizedStyles,
} from '../../../services';
import {
  EuiDisabledProps,
  useEuiDisabledElement,
} from '../../../services/hooks/useEuiDisabledElement';
import {
  useEuiButtonColorCSS,
  useEuiButtonFocusCSS,
  _EuiExtendedButtonColor,
} from '../../../global_styling/mixins/_button';
import {
  CommonProps,
  ExclusiveUnion,
  PropsForAnchor,
  PropsForButton,
} from '../../common';
import { IconType, IconSize, EuiIcon } from '../../icon';
import { EuiLoadingSpinner } from '../../loading';
import { useEuiButtonCommonProps } from '../use_button_common_props';
import { euiButtonIconStyles } from './button_icon.styles';

export const SIZES = ['xs', 's', 'm'] as const;
export type EuiButtonIconSizes = (typeof SIZES)[number];

export const DISPLAYS = ['base', 'empty', 'fill'] as const;
type EuiButtonIconDisplay = (typeof DISPLAYS)[number];

export interface EuiButtonIconProps extends CommonProps, EuiDisabledProps {
  /**
   * Icon to render, any `type` accepted by `EuiIcon`. Replaced by a loading spinner while `isLoading` is set.
   */
  iconType: IconType;
  /**
   * Color of the button, from the named color palette. Avoid `accent`, `warning`, `neutral` and `risk` on standalone buttons, as they exist to serve other components.
   */
  color?: _EuiExtendedButtonColor;
  /**
   * Accessible name of the button. Required unless `aria-labelledby` is set, as the button has no text. A console warning is logged otherwise.
   */
  'aria-label'?: string;
  /**
   * Id of the element that labels the button. Alternative to `aria-label`.
   */
  'aria-labelledby'?: string;
  /**
   * Overall size of the button, matching the sizes of the other buttons.
   */
  size?: EuiButtonIconSizes;
  /**
   * Size of the icon only. Does not change the size of the button.
   */
  iconSize?: IconSize;
  /**
   * Applies the boolean state as the `aria-pressed` property to create a toggle button.
   * *Only use when the readable text does not change between states.*
   */
  isSelected?: boolean;
  /**
   * Visual style: `base` matches EuiButton, `fill` matches a filled EuiButton and `empty` (default) matches EuiButtonEmpty.
   */
  display?: EuiButtonIconDisplay;
  /**
   * Disables the button and replaces the icon with a loading spinner.
   */
  isLoading?: boolean;
}

export type EuiButtonIconPropsForAnchor = {
  /**
   * Only applied when the component renders a `button`, so it has no effect on a link.
   */
  type?: AnchorHTMLAttributes<HTMLAnchorElement>['type'];
} & PropsForAnchor<
  EuiButtonIconProps,
  {
    /**
     * Ref to the rendered element. A disabled link renders a `button`, so the ref points to that instead.
     */
    buttonRef?: Ref<HTMLAnchorElement>;
  }
>;

export type EuiButtonIconPropsForButton = {
  /**
   * Native `type` of the `button` element. Not applied when `href` renders a link.
   */
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
} & PropsForButton<
  EuiButtonIconProps,
  {
    /**
     * Ref to the rendered `button` element.
     */
    buttonRef?: Ref<HTMLButtonElement>;
  }
>;

export type Props = ExclusiveUnion<
  EuiButtonIconPropsForAnchor,
  EuiButtonIconPropsForButton
>;

/**
 * Compact actions whose icon is widely understood.
 *
 * @example
 * ```tsx
 * <EuiButtonIcon aria-label="Settings" iconType="gear" size="s" />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/button-icon/|EuiButtonIcon documentation}
 * @see {@link https://eui.elastic.co/docs/components/button-icon.md|EuiButtonIcon documentation as Markdown, for agents}
 */
export const EuiButtonIcon: FunctionComponent<Props> = ({
  className,
  iconType,
  iconSize = 'm',
  color: _color = 'primary',
  isDisabled: _isDisabled,
  disabled,
  hasAriaDisabled: _hasAriaDisabled,
  href,
  type = 'button',
  display: _display = 'empty',
  target,
  rel,
  size: _size = 'xs',
  buttonRef,
  isSelected: _isSelected,
  isLoading,
  id,
  onClick: _onClick,
  ...rest
}) => {
  const {
    size,
    color,
    isDisabled,
    hasAriaDisabled = false,
    display,
    isSelected,
    onClick,
  } = useEuiButtonCommonProps<EuiButtonIconSizes, _EuiExtendedButtonColor>({
    size: _size,
    color: _color,
    isDisabled: _isDisabled,
    hasAriaDisabled: _hasAriaDisabled,
    display: _display,
    href,
    disabled,
    isLoading,
    id,
    isSelected: _isSelected,
    onClick: _onClick,
  });

  const { ref: disabledRef, ...disabledButtonProps } =
    useEuiDisabledElement<HTMLButtonElement>({
      isDisabled: isDisabled,
      hasAriaDisabled,
      onKeyDown: rest.onKeyDown,
    });

  const setCombinedRef = useCombinedRefs([
    disabledRef,
    buttonRef as Ref<HTMLButtonElement | HTMLAnchorElement>,
  ]);

  const ariaHidden = rest['aria-hidden'];
  const isAriaHidden = ariaHidden === 'true' || ariaHidden === true;

  if (!rest['aria-label'] && !rest['aria-labelledby'] && !isAriaHidden) {
    console.warn(
      `EuiButtonIcon requires aria-label or aria-labelledby to be specified because icon-only
      buttons are screen-reader-inaccessible without them.`
    );
  }

  const buttonColorStyles = useEuiButtonColorCSS({ display });
  const buttonFocusStyle = useEuiButtonFocusCSS();

  const styles = useEuiMemoizedStyles(euiButtonIconStyles);
  const cssStyles = [
    styles.euiButtonIcon,
    styles[size],
    buttonColorStyles[isDisabled ? 'disabled' : color],
    buttonFocusStyle,
    isDisabled && styles.isDisabled,
  ];

  const classes = classNames('euiButtonIcon', className);

  // Add an icon to the button if one exists.
  let buttonIcon;

  if (iconType && !isLoading) {
    buttonIcon = (
      <EuiIcon
        className="euiButtonIcon__icon"
        type={iconType}
        size={iconSize}
        aria-hidden="true"
        color="inherit" // forces the icon to inherit its parent color
      />
    );
  }

  if (iconType && isLoading) {
    // `original` size doesn't exist in `EuiLoadingSpinner`
    // when the `iconSize` is `original` we don't pass any size to the `EuiLoadingSpinner`
    // so it gets the default size
    const loadingSize = iconSize === 'original' ? undefined : iconSize;

    // When the button is disabled the text gets gray
    // and in some buttons the background gets a light gray
    // for better contrast we want to change the border of the spinner
    // to have the same color of the text. This way we ensure the borders
    // are always visible. The default spinner color could be very light.
    const loadingSpinnerColor = isDisabled
      ? { border: 'currentcolor' }
      : undefined;

    buttonIcon = (
      <EuiLoadingSpinner size={loadingSize} color={loadingSpinnerColor} />
    );
  }

  // <a> elements don't respect the `disabled` attribute. So if we're disabled, we'll just pretend
  // this is a button and piggyback off its disabled styles.
  if (href && !isDisabled) {
    const secureRel = getSecureRelForTarget({ href, target, rel });

    return (
      <a
        css={cssStyles}
        tabIndex={isAriaHidden ? -1 : undefined}
        className={classes}
        href={href}
        target={target}
        rel={secureRel}
        ref={setCombinedRef as Ref<HTMLAnchorElement>}
        id={id}
        onClick={onClick as AnchorHTMLAttributes<HTMLAnchorElement>['onClick']}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {buttonIcon}
      </a>
    );
  }

  let buttonType: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  return (
    <button
      css={cssStyles}
      tabIndex={isAriaHidden ? -1 : undefined}
      disabled={isDisabled}
      className={classes}
      aria-pressed={isSelected}
      type={type as typeof buttonType}
      ref={setCombinedRef as Ref<HTMLButtonElement>}
      id={id}
      onClick={onClick as ButtonHTMLAttributes<HTMLButtonElement>['onClick']}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      {...disabledButtonProps}
    >
      {buttonIcon}
    </button>
  );
};
