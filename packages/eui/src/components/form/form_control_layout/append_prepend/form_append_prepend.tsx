/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ButtonHTMLAttributes,
  FunctionComponent,
  HTMLAttributes,
  ReactNode,
  useContext,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../../services';
import { CommonProps, ExclusiveUnion } from '../../../common';
import { EuiIcon, IconType } from '../../../icon';
import { EuiFormLabel } from '../../form_label';
import {
  _EuiFormLabelProps,
  _EuiFormLabelSpanProps,
} from '../../form_label/form_label';
import { euiFormAppendPrependStyles } from './form_append_prepend.styles';
import { EuiFormControlLayoutContext } from '../form_control_layout_context';

export type EuiFormAppendProps = EuiFormAppendPrependBaseProps;

/**
 * A label, icons or button shown after the input inside an `EuiFormControlLayout`.
 *
 * @example
 * ```tsx
 * <EuiFieldText
 *   append={<EuiFormAppend label="px" />}
 *   id="docs-append"
 *   placeholder="Text field"
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form-append/|EuiFormAppend documentation}
 * @see {@link https://eui.elastic.co/docs/components/form-append.md|EuiFormAppend documentation as Markdown, for agents}
 */
export const EuiFormAppend = ({ className, ...rest }: EuiFormAppendProps) => {
  const classes = classNames('euiFormAppend', className);

  return <EuiFormAppendPrepend className={classes} {...rest} side="append" />;
};

export type EuiFormPrependProps = EuiFormAppendPrependBaseProps;

/**
 * A label, icons or button shown before the input inside an `EuiFormControlLayout`.
 *
 * @example
 * ```tsx
 * <EuiFieldText
 *   id="docs-prepend"
 *   placeholder="Text field"
 *   prepend={<EuiFormPrepend label="https://" />}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/form-prepend/|EuiFormPrepend documentation}
 * @see {@link https://eui.elastic.co/docs/components/form-prepend.md|EuiFormPrepend documentation as Markdown, for agents}
 */
export const EuiFormPrepend = ({ className, ...rest }: EuiFormPrependProps) => {
  const classes = classNames('euiFormPrepend', className);

  return <EuiFormAppendPrepend className={classes} {...rest} side="prepend" />;
};

export type EuiFormAppendPrependCommonProps = CommonProps & {
  /**
   * Text shown between the icons. Renders a `<label>` linked to `inputId`, or a `<span>` when the element is a button.
   */
  label?: ReactNode;
  /**
   * Icon shown before the label. Hidden from screen readers.
   */
  iconLeft?: IconType;
  /**
   * Icon shown after the label. Hidden from screen readers.
   */
  iconRight?: IconType;
  /**
   * Content rendered after the label and the right icon.
   */
  children?: ReactNode;
  /**
   * The `id` of the input that the label points to via `htmlFor`. Not used when the element is a button. Defaults to the `inputId` of the parent `EuiFormControlLayout`.
   */
  inputId?: string;
  /**
   * Renders the element with smaller height and padding. Defaults to the `compressed` value of the parent `EuiFormControlLayout`.
   */
  compressed?: boolean;
};

export type EuiFormAppendPrependButtonProps =
  EuiFormAppendPrependCommonProps & {
    /**
     * Renders a `<button>`. Passing an `onClick` handler also renders a `<button>`, even without this value.
     */
    element?: 'button';
    /**
     * Disables the button: sets the native `disabled` attribute and applies disabled styling.
     */
    isDisabled?: boolean;
  } & ButtonHTMLAttributes<HTMLButtonElement>;

export type EuiFormAppendPrependDivProps = EuiFormAppendPrependCommonProps & {
  /**
   * Renders a non-interactive `<div>`. This is the default.
   */
  element?: 'div';
} & HTMLAttributes<HTMLDivElement>;

export type EuiFormAppendPrependBaseProps = ExclusiveUnion<
  EuiFormAppendPrependButtonProps,
  EuiFormAppendPrependDivProps
>;

export type EuiFormAppendPrependProps = {
  side: 'append' | 'prepend';
} & EuiFormAppendPrependBaseProps;

/* Internal component */

export const EuiFormAppendPrepend: FunctionComponent<
  EuiFormAppendPrependProps
> = ({
  element = 'div',
  id,
  side,
  children,
  className,
  inputId: _inputId,
  compressed: _compressed,
  iconLeft: _iconLeft,
  iconRight: _iconRight,
  label: _label,
  isDisabled: _isDisabled,
  disabled,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiFormAppendPrependStyles);

  const {
    compressed: formLayoutCompressed,
    inputId: formLayoutInputId,
    isDisabled: formLayoutIsDisabled,
  } = useContext(EuiFormControlLayoutContext);
  const compressed = _compressed ?? formLayoutCompressed;
  const inputId = _inputId ?? formLayoutInputId;

  // Adding automatic check on onClick for DevX convenience, this doesn't replace defining `element`
  const isButton = element === 'button' || typeof rest.onClick === 'function';
  const isDisabled =
    _isDisabled || disabled || (!isButton && formLayoutIsDisabled);

  const iconLeft = _iconLeft && <EuiIcon type={_iconLeft} aria-hidden={true} />;
  const iconRight = _iconRight && (
    <EuiIcon type={_iconRight} aria-hidden={true} />
  );

  const cssStyles = [
    styles.side,
    compressed ? styles.compressed : styles.uncompressed,
    isButton && !isDisabled && styles.isInteractive,
    isDisabled && styles.disabled,
  ];

  const labelProps = isButton
    ? ({
        type: 'span',
        id,
        className: 'eui-textTruncate',
      } as _EuiFormLabelSpanProps)
    : ({
        type: 'label',
        id,
        htmlFor: inputId || undefined,
      } as _EuiFormLabelProps);

  const label = _label && <EuiFormLabel {...labelProps}>{_label}</EuiFormLabel>;

  const content = (
    <>
      {iconLeft}
      {label}
      {iconRight}
      {children}
    </>
  );

  let component = (
    <div
      className={className}
      css={cssStyles}
      {...(rest as React.HTMLAttributes<HTMLDivElement>)}
    >
      {content}
    </div>
  );

  if (isButton) {
    component = (
      <button
        className={className}
        css={cssStyles}
        disabled={isDisabled}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {content}
      </button>
    );
  }

  return <div css={styles.wrapper}>{component}</div>;
};
