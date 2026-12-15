/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  Ref,
  FunctionComponent,
  ButtonHTMLAttributes,
  ReactNode,
  useEffect,
  useState,
  useMemo,
} from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, useGeneratedHtmlId } from '../../../services';
import { CommonProps } from '../../common';
import { EuiScreenReaderOnly } from '../../accessibility';

import {
  EuiFormControlLayout,
  EuiFormControlLayoutProps,
} from '../form_control_layout';
import { useFormContext } from '../eui_form_context';

import { type EuiSuperSelectOption } from './super_select_item';
import { euiSuperSelectControlStyles } from './super_select.styles';

export interface EuiSuperSelectControlProps<T>
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'placeholder'> {
  /**
   * Ref to the button element that toggles the options list. Ignored by `EuiSuperSelect`, which sets its own ref for focus management.
   */
  buttonRef?: Ref<HTMLButtonElement>;
  /**
   * Reduces the height of the control and its prepend and append nodes.
   * @default false
   */
  compressed?: boolean;
  /**
   * Expand to fill 100% of the parent.
   * Defaults to `fullWidth` prop of `<EuiForm>`.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Shows the invalid state styling and icon.
   * @default false
   */
  isInvalid?: boolean;
  /**
   * Shows a loading spinner on the right side of the control.
   * @default false
   */
  isLoading?: boolean;
  /**
   * Applies read-only styling and disables the button, so the options cannot be opened.
   */
  readOnly?: boolean;

  /**
   * Sets the `name` of the hidden input that holds the selected value, for native form submission.
   */
  name?: string;
  /**
   * Shown instead of the selected option when no option matches the current value.
   */
  placeholder?: ReactNode;
  value?: T;

  options?: Array<EuiSuperSelectOption<T>>;

  /**
   * Creates an input group with element(s) coming before input.
   * `string` | `ReactElement` or an array of these
   */
  prepend?: EuiFormControlLayoutProps['prepend'];

  /**
   * Creates an input group with element(s) coming after input.
   * `string` | `ReactElement` or an array of these
   */
  append?: EuiFormControlLayoutProps['append'];
}

export const EuiSuperSelectControl: <T = string>(
  props: EuiSuperSelectControlProps<T> & { isDropdownOpen?: boolean }
) => ReturnType<FunctionComponent<EuiSuperSelectControlProps<T>>> = (props) => {
  const { defaultFullWidth } = useFormContext();
  const {
    buttonRef,
    className,
    options,
    id,
    name,
    fullWidth = defaultFullWidth,
    isLoading = false,
    isInvalid = false,
    isDropdownOpen,
    readOnly,
    defaultValue,
    compressed = false,
    value,
    placeholder,
    prepend,
    append,
    disabled,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledByProp,
    ...rest
  } = props;

  const classes = classNames(
    'euiSuperSelectControl',
    {
      'euiSuperSelectControl-isLoading': isLoading,
      'euiSuperSelectControl-isInvalid': isInvalid,
    },
    className
  );

  const styles = useEuiMemoizedStyles(euiSuperSelectControlStyles);
  const cssStyles = [
    styles.euiSuperSelect__control,
    compressed ? styles.compressed : styles.uncompressed,
    fullWidth ? styles.fullWidth : styles.formWidth,
    (prepend || append) && styles.inGroup,
    isDropdownOpen && styles.open,
    isInvalid && styles.invalid,
    readOnly && styles.readOnly,
    disabled && !readOnly && styles.disabled,
  ];

  const inputValue = value != null ? value : defaultValue;

  const selectedValue = useMemo(() => {
    if (inputValue != null) {
      const selectedOption = options?.find(
        (option) => option.value === inputValue
      );
      return selectedOption ? selectedOption.inputDisplay : undefined;
    }
  }, [inputValue, options]);

  const showPlaceholder = !!placeholder && !selectedValue;

  // An extra screen reader workaround is required here to make sure `id`s
  // passed from EuiFormRow are inherited by the targetable <button> element
  const [formLabelId, setFormLabelId] = useState('');
  const hasFormLabel = !!formLabelId;
  useEffect(() => {
    if (id) {
      const formRowLabel = `${id}-label`;
      const hasFormLabel = !!document.getElementById(formRowLabel);
      if (hasFormLabel) {
        setFormLabelId(formRowLabel);
      }
    }
  }, [id]);

  // `aria-label`s are rendered as a separate screen reader only element instead
  // of being set on the <button>, so that the label can be combined with (rather
  // than override) the currently selected value, which is the button's content
  const ariaLabelId = useGeneratedHtmlId({ suffix: 'label' });
  const generatedButtonId = useGeneratedHtmlId({ suffix: 'button' });

  // Consumer-passed labels take precedence over the label rendered by EuiFormRow
  const externalLabelId =
    ariaLabelledByProp ||
    (ariaLabel ? ariaLabelId : hasFormLabel ? formLabelId : undefined);

  const buttonId = externalLabelId
    ? hasFormLabel
      ? `${id}-button`
      : generatedButtonId
    : undefined;
  // Self-reference the button so that its content (the selected value) remains
  // part of the accessible name alongside the external label
  const ariaLabelledBy = externalLabelId
    ? `${buttonId} ${externalLabelId}`
    : undefined;

  return (
    <>
      <input
        type="hidden"
        id={id}
        name={name}
        value={String(inputValue ?? '')}
        readOnly={readOnly}
      />

      {ariaLabel && !ariaLabelledByProp && (
        <EuiScreenReaderOnly>
          <span id={ariaLabelId}>{ariaLabel}</span>
        </EuiScreenReaderOnly>
      )}

      <EuiFormControlLayout
        isDropdown
        fullWidth={fullWidth}
        isLoading={isLoading}
        isInvalid={isInvalid}
        isDisabled={disabled}
        readOnly={readOnly}
        compressed={compressed}
        prepend={prepend}
        append={append}
      >
        <button
          type="button"
          className={classes}
          css={cssStyles}
          aria-haspopup="listbox"
          aria-labelledby={ariaLabelledBy}
          id={buttonId}
          disabled={disabled || readOnly}
          {...rest}
          ref={buttonRef}
        >
          {showPlaceholder ? (
            <span
              className="euiSuperSelectControl__placeholder"
              css={styles.euiSuperSelect__placeholder}
            >
              {placeholder}
            </span>
          ) : (
            selectedValue
          )}
        </button>
      </EuiFormControlLayout>
    </>
  );
};
