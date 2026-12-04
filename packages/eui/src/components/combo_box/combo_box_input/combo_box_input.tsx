/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FocusEventHandler,
  KeyboardEventHandler,
  RefCallback,
  ReactNode,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { CommonProps } from '../../common';
import {
  htmlIdGenerator,
  keys,
  CanvasTextUtils,
  useEuiMemoizedStyles,
} from '../../../services';
import { EuiScreenReaderOnly } from '../../accessibility';
import {
  EuiFormControlLayout,
  EuiFormControlLayoutProps,
} from '../../form/form_control_layout';
import { EuiFormControlLayoutIconsProps } from '../../form/form_control_layout/form_control_layout_icons';

import {
  EuiComboBoxOptionOption,
  EuiComboBoxSingleSelectionShape,
  OptionHandler,
} from '../types';
import { EuiComboBoxOptionAppendPrepend } from '../utils';
import { EuiComboBoxPill } from './combo_box_pill';
import { euiComboBoxInputStyles } from './combo_box_input.styles';

export interface EuiComboBoxInputProps<T> extends CommonProps {
  compressed: boolean;
  focusedOptionId?: string;
  fullWidth?: boolean;
  hasSelectedOptions: boolean;
  id?: string;
  inputRef?: RefCallback<HTMLInputElement>;
  isDisabled?: boolean;
  isListOpen: boolean;
  noIcon: boolean;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange: (searchValue: string) => void;
  onClear?: () => void;
  onClick: () => void;
  onCloseListClick: () => void;
  onFocus: FocusEventHandler<HTMLInputElement>;
  onOpenListClick: () => void;
  onRemoveOption: OptionHandler<T>;
  placeholder?: string;
  rootId: ReturnType<typeof htmlIdGenerator>;
  searchValue: string;
  selectedOptions: Array<EuiComboBoxOptionOption<T>>;
  singleSelection?: boolean | EuiComboBoxSingleSelectionShape;
  toggleButtonRef?: RefCallback<HTMLButtonElement | HTMLSpanElement>;
  value?: string;
  prepend?: EuiFormControlLayoutProps['prepend'];
  append?: EuiFormControlLayoutProps['append'];
  isLoading?: boolean;
  isInvalid?: boolean;
  autoFocus?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

export const EuiComboBoxInput = <T,>({
  compressed,
  focusedOptionId,
  fullWidth,
  hasSelectedOptions,
  id,
  inputRef,
  isDisabled,
  isListOpen,
  noIcon,
  onBlur,
  onChange,
  onClear,
  onClick,
  onFocus,
  onCloseListClick,
  onOpenListClick,
  onRemoveOption,
  placeholder,
  rootId,
  searchValue,
  selectedOptions,
  singleSelection,
  value,
  prepend,
  append,
  isLoading,
  isInvalid,
  autoFocus,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  'aria-describedby': ariaDescribedby,
}: EuiComboBoxInputProps<T>) => {
  const [inputWidth, setInputWidth] = useState(2);
  const [hasFocus, setHasFocus] = useState(false);

  const widthUtils = useRef<CanvasTextUtils>();

  const inputRefCallback = useCallback(
    (el: HTMLInputElement) => {
      widthUtils.current = new CanvasTextUtils({ container: el });
      inputRef?.(el);
    },
    [inputRef]
  );

  const isSingleSelectionConfig =
    singleSelection && typeof singleSelection === 'object';
  const asPlainText = !!(
    isSingleSelectionConfig && singleSelection.asPlainText
  );

  const prevSearchValue = useRef(searchValue);
  useLayoutEffect(() => {
    if (prevSearchValue.current === searchValue) return;
    prevSearchValue.current = searchValue;

    if (!widthUtils.current) return;
    if (asPlainText) return;

    widthUtils.current.setTextToCheck(searchValue);
    // Canvas has minute subpixel differences in rendering compared to DOM
    // We'll buffer the input by ~2px just to ensure sufficient width
    setInputWidth(Math.ceil(widthUtils.current.textWidth) + 2);
  }, [searchValue, asPlainText]);

  const handleFocus: FocusEventHandler<HTMLInputElement> = (event) => {
    onFocus(event);
    setHasFocus(true);
  };

  const handleBlur: FocusEventHandler<HTMLInputElement> = (event) => {
    onBlur?.(event);
    setHasFocus(false);
  };

  const onKeyDown: KeyboardEventHandler<HTMLInputElement> = (event) => {
    const searchIsEmpty = !searchValue.length;

    if (event.key === keys.BACKSPACE) {
      // When backspacing in a plain text combobox, change normally and remove the selection
      if (asPlainText) {
        onChange(event.currentTarget.value);

        if (hasSelectedOptions) {
          onRemoveOption(selectedOptions[selectedOptions.length - 1]);
        }
      }
      // When backspacing from an empty input, delete the last pill option in the list
      else if (searchIsEmpty && hasSelectedOptions) {
        onRemoveOption(selectedOptions[selectedOptions.length - 1]);

        if (!!singleSelection && !isListOpen) {
          onOpenListClick();
        }
      }
    }
  };

  const inputValue = asPlainText
    ? searchValue || selectedOptions?.[0]?.label || ''
    : searchValue;

  const renderPills = () => {
    // Don't render a pill for plain text comboboxes - use the input instead
    if (asPlainText) return null;
    // Don't render the single pill selection while searching
    if (singleSelection && searchValue) return null;

    if (!selectedOptions || !selectedOptions.length) return null;

    return selectedOptions.map((option) => {
      const {
        key,
        label,
        color,
        onClick,
        append,
        prepend,
        truncationProps,
        toolTipContent,
        toolTipProps,
        ...rest
      } = option;
      const pillOnClose =
        isDisabled || singleSelection || onClick ? undefined : onRemoveOption;
      return (
        <EuiComboBoxPill
          option={option}
          onClose={pillOnClose}
          key={key ?? label.toLowerCase()}
          color={color}
          onClick={onClick}
          onClickAriaLabel={onClick ? 'Change' : undefined}
          {...rest}
        >
          {label}
        </EuiComboBoxPill>
      );
    });
  };

  let removeOptionMessage: ReactNode;
  let removeOptionMessageId;

  if (hasFocus) {
    const readPlaceholder = placeholder ? `${placeholder}.` : '';
    const removeOptionMessageContent =
      `Combo box. Selected. ${searchValue ? `${searchValue}. Selected. ` : ''}${
        selectedOptions && selectedOptions.length > 0
          ? `${value}. Press Backspace to delete ${
              selectedOptions[selectedOptions.length - 1].label
            }. `
          : ''
      }Combo box input. ${readPlaceholder} Type some text or, to display a list of choices, press Down Arrow. ` +
      'To exit the list of choices, press Escape.';

    removeOptionMessageId = rootId('removeOptionMessage');

    // aria-live="assertive" will read this message aloud immediately once it enters the DOM.
    // We'll render to the DOM when the input gains focus and remove it when the input loses focus.
    // We'll use aria-hidden to prevent default aria information from being read by the screen
    // reader.
    removeOptionMessage = (
      <EuiScreenReaderOnly>
        <span aria-live="polite" id={removeOptionMessageId}>
          {removeOptionMessageContent}
        </span>
      </EuiScreenReaderOnly>
    );
  }

  const isInGroup = singleSelection && (prepend || append);
  const showPlaceholder =
    placeholder && !selectedOptions?.length && !searchValue;

  const clickProps: EuiFormControlLayoutIconsProps = {};
  if (!isDisabled && onClear && hasSelectedOptions) {
    clickProps.clear = {
      'data-test-subj': 'comboBoxClearButton',
      onClick: onClear,
    };
  }

  let icon: EuiFormControlLayoutIconsProps['icon'];
  if (!noIcon && !isDisabled) {
    icon = {
      'aria-label': isListOpen
        ? 'Close list of options'
        : 'Open list of options',
      'data-test-subj': 'comboBoxToggleListButton',
      disabled: isDisabled,
      onClick: isListOpen && !isDisabled ? onCloseListClick : onOpenListClick,
      side: 'right',
      tabIndex: -1,
      type: 'chevronSingleDown',
    };
  }

  const wrapClasses = classNames('euiComboBox__inputWrap', {
    'euiComboBox__inputWrap--plainText': asPlainText,
  });

  const styles = useEuiMemoizedStyles(euiComboBoxInputStyles);

  const stateCss = isListOpen
    ? styles.open
    : isInvalid
    ? styles.invalid
    : undefined;

  const cssStyles = [
    styles.euiComboBoxInputWrapper,
    !singleSelection && styles.multiSelect,
    compressed ? styles.compressed : styles.uncompressed,
    ...(asPlainText || showPlaceholder
      ? [
          styles.plainText.plainText,
          compressed
            ? styles.plainText.compressed
            : styles.plainText.uncompressed,
        ]
      : []),
    isDisabled ? styles.disabled : stateCss,
    isInGroup && styles.inGroup,
  ];
  const formLayoutStyles = [
    styles.formLayout.euiComboBox__formControlLayout,
    !singleSelection && styles.formLayout.multiSelect,
  ];

  return (
    <EuiFormControlLayout
      icon={icon}
      {...clickProps}
      inputId={id}
      isLoading={isLoading}
      isInvalid={isInvalid}
      isDisabled={isDisabled}
      compressed={compressed}
      fullWidth={fullWidth}
      prepend={prepend}
      append={append}
      css={formLayoutStyles}
    >
      <div
        css={cssStyles}
        className={wrapClasses}
        data-test-subj="comboBoxInput"
        onClick={onClick}
        tabIndex={-1} // becomes onBlur event's relatedTarget, otherwise relatedTarget is null when clicking on this div
      >
        {renderPills()}
        <EuiComboBoxOptionAppendPrepend
          option={asPlainText ? selectedOptions?.[0] : undefined}
          classNamePrefix="euiComboBoxPlainTextSelection"
          marginSize="xxs"
        >
          <input
            aria-activedescendant={focusedOptionId}
            aria-autocomplete="list"
            aria-controls={isListOpen ? rootId('listbox') : ''}
            aria-expanded={isListOpen}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledby}
            aria-describedby={ariaDescribedby}
            aria-invalid={isInvalid}
            aria-haspopup="listbox"
            css={styles.euiComboBoxInput}
            className="euiComboBox__input"
            data-test-subj="comboBoxSearchInput"
            disabled={isDisabled}
            id={id}
            onBlur={handleBlur}
            onChange={(event) => onChange(event.target.value)}
            onFocus={handleFocus}
            onKeyDown={onKeyDown}
            ref={inputRefCallback}
            role="combobox"
            style={{
              inlineSize: asPlainText || showPlaceholder ? '100%' : inputWidth,
            }}
            placeholder={showPlaceholder ? placeholder : undefined}
            value={inputValue}
            autoFocus={autoFocus}
            autoComplete="off"
            // Force the menu to re-open on every input click - only necessary when plain text
            onClick={asPlainText ? (onFocus as any) : undefined} // Type shenanigans - event should be mostly the same
          />
        </EuiComboBoxOptionAppendPrepend>
        {removeOptionMessage}
      </div>
    </EuiFormControlLayout>
  );
};
