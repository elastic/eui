/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  isValidElement,
  ReactNode,
  useContext,
} from 'react';

import classNames from 'classnames';
import { useEuiMemoizedStyles } from '../../../services';
import { EuiButtonEmpty, type EuiButtonEmptyProps } from '../../button';
import { EuiFieldTextProps } from '../field_text';
import { euiFormControlButtonStyles } from './form_control_button.styles';
import { useInnerText } from '../../inner_text';
import {
  EuiButtonEmptyPropsForAnchor,
  EuiButtonEmptyPropsForButton,
} from '../../button/button_empty/button_empty';
import { EuiFormControlLayoutContext } from '../form_control_layout/form_control_layout_context';

export type EuiFormControlButtonInputProps = {
  /**
   * Text shown in placeholder styling when no `value` is passed.
   */
  placeholder?: EuiFieldTextProps['placeholder'];
  /**
   * Renders a shorter button. Defaults to the `compressed` state of a parent `EuiFormControlLayout`.
   */
  compressed?: EuiFieldTextProps['compressed'];
  /**
   * Applies the invalid state styling. Defaults to the invalid state of a parent `EuiFormControlLayout`.
   */
  isInvalid?: EuiFieldTextProps['isInvalid'];
  /**
   * Expands the button to 100% of its parent. When `false`, uses the standard form control width.
   * @default true
   */
  fullWidth?: boolean;
};
export type EuiFormControlButtonProps = EuiFormControlButtonInputProps &
  Omit<
    EuiButtonEmptyProps,
    'value' | 'color' | 'size' | 'flush' | 'isSelected'
  > & {
    /**
     * Label shown like an input value, in place of `placeholder`. For plain text, also sets the native `value` of the button.
     */
    value?: ReactNode;
  };

/**
 * A button styled like a form input, used to open a popover or dialog for choosing a value.
 *
 * @example
 * ```tsx
 * <EuiFormControlLayout isDropdown>
 *   <EuiFormControlButton placeholder="Placeholder text" />
 * </EuiFormControlLayout>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form-control-button/|EuiFormControlButton documentation}
 * @see {@link https://eui.elastic.co/docs/components/form-control-button.md|EuiFormControlButton documentation as Markdown, for agents}
 */
export const EuiFormControlButton: FunctionComponent<
  EuiFormControlButtonProps
> = ({
  children,
  value,
  placeholder,
  className,
  contentProps: _contentProps,
  textProps: _textProps,
  compressed: _compressed,
  isDisabled: _isDisabled,
  isInvalid: _isInvalid,
  fullWidth = true,
  iconSide: _iconSide,
  isLoading: _isLoading,
  href,
  rel, // required by our local href-with-rel eslint rule
  ...rest
}) => {
  const [buttonTextRef, innerText] = useInnerText();

  const {
    isDisabled: formLayoutIsDisabled,
    isInvalid: formLayoutIsInvalid,
    isLoading: formLayoutIsLoading,
    readOnly: formLayoutReadOnly,
    compressed: formLayoutCompressed,
  } = useContext(EuiFormControlLayoutContext);

  const isDisabled = _isDisabled ?? formLayoutIsDisabled;
  const isInvalid = _isInvalid ?? formLayoutIsInvalid;
  const isLoading = formLayoutIsLoading === true ? false : _isLoading;
  const compressed = _compressed ?? formLayoutCompressed;
  const hasText = value || placeholder;
  const iconSide = isLoading ? 'right' : _iconSide;

  const styles = useEuiMemoizedStyles(euiFormControlButtonStyles);
  const classes = classNames('euiFormControlButton', className);

  const cssStyles = [
    styles.euiFormControlButton,
    isInvalid && styles.isInvalid,
    isLoading && styles.isLoading,
    formLayoutReadOnly && styles.readOnly,
    compressed && styles.compressed,
    fullWidth ? styles.fullWidth : styles.formWidth,
  ];

  const contentProps = {
    ..._contentProps,
    css: [
      styles.euiFormControlButton__content,
      !hasText && iconSide === 'right' && styles.alignEnd,
      _contentProps?.css,
    ],
  };

  const customTextProps = {
    ..._textProps,
    className: classNames(
      'eui-textTruncate',
      _textProps && _textProps?.className
    ),
    css: [
      styles.textContent,
      !value && styles.placeholder,
      _textProps && _textProps?.css,
    ],
  };

  const content = children ? (
    isValidElement(children) ? (
      children
    ) : (
      <span>{children}</span>
    )
  ) : null;

  const linkProps = {
    href,
    rel,
    ...rest,
  } as EuiButtonEmptyPropsForAnchor;

  const buttonProps = {
    value: value ? innerText ?? '' : undefined,
    ...rest,
  } as EuiButtonEmptyPropsForButton;

  const restProps = href ? linkProps : buttonProps;

  return (
    <EuiButtonEmpty
      css={cssStyles}
      className={classes}
      contentProps={contentProps}
      textProps={false}
      color="text"
      isDisabled={isDisabled}
      isLoading={isLoading}
      iconSide={isLoading ? 'right' : iconSide}
      {...restProps}
    >
      {hasText && (
        <span {...customTextProps} ref={buttonTextRef}>
          {value || placeholder}
        </span>
      )}
      {hasText && content && ' '}
      {content}
    </EuiButtonEmpty>
  );
};
