/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  forwardRef,
  InputHTMLAttributes,
  KeyboardEvent,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { keys, useEuiMemoizedStyles } from '../../../services';
import { Browser } from '../../../services/browser';
import { CommonProps } from '../../common';
import { useEuiI18n } from '../../i18n';

import {
  EuiFormControlLayout,
  EuiFormControlLayoutProps,
} from '../form_control_layout';
import { EuiValidatableControl } from '../validatable_control';
import { useFormContext } from '../eui_form_context';

import { euiFieldSearchStyles } from './field_search.styles';

export interface EuiFieldSearchProps
  extends CommonProps,
    InputHTMLAttributes<HTMLInputElement> {
  name?: string;
  id?: string;
  placeholder?: string;
  value?: string;
  isInvalid?: boolean;
  /**
   * Expand to fill 100% of the parent.
   * Defaults to `fullWidth` prop of `<EuiForm>`.
   * @default false
   */
  fullWidth?: boolean;
  isLoading?: boolean;
  /**
   * Called when the user presses [Enter] OR on change if the incremental prop is `true`.
   * If you don't need the on[Enter] functionality, prefer using onChange
   */
  onSearch?: (value: string) => void;
  /**
   * When `true` the search will be executed (that is, the `onSearch` will be called) as the
   * user types.
   */
  incremental?: boolean;
  /**
   * when `true` creates a shorter height input
   */
  compressed?: boolean;
  inputRef?: (node: HTMLInputElement | null) => void;
  /**
   * Shows a button that quickly clears any input
   */
  isClearable?: boolean;
  /**
   * Creates an input group with element(s) coming before input
   * `string` | `ReactElement` or an array of these
   */
  prepend?: EuiFormControlLayoutProps['prepend'];

  /**
   * Creates an input group with element(s) coming after input.
   * `string` | `ReactElement` or an array of these
   */
  append?: EuiFormControlLayoutProps['append'];
}

/**
 * Matches the instance fields of the former class component, so existing
 * `ref` consumers keep working
 */
export interface EuiFieldSearchRef {
  inputElement: HTMLInputElement | null;
  onClear: () => void;
}

let isSearchSupported: boolean = false;

/**
 * @see {@link https://eui.elastic.co/docs/components/forms/search-and-filter/search/|EuiFieldSearch documentation}
 */
export const EuiFieldSearch = forwardRef<
  EuiFieldSearchRef,
  EuiFieldSearchProps
>((props, ref) => {
  const {
    className,
    id,
    name,
    placeholder,
    isInvalid,
    disabled,
    fullWidth: _fullWidth,
    isLoading = false,
    inputRef,
    incremental = false,
    compressed = false,
    onSearch,
    isClearable: _isClearable = true,
    append,
    prepend,
    onKeyUp,
    ...rest
  } = props;
  const { defaultFullWidth } = useFormContext();
  const fullWidth = _fullWidth ?? defaultFullWidth;

  const [stateValue, setStateValue] = useState(
    rest.value || String(rest.defaultValue || '')
  );

  const inputElement = useRef<HTMLInputElement | null>(null);

  // The native listeners are attached once on mount, so they read the
  // latest value and onSearch from refs
  const valueRef = useRef(stateValue);
  valueRef.current = stateValue;
  const onSearchRef = useRef(onSearch);
  onSearchRef.current = onSearch;

  useEffect(() => {
    const input = inputElement.current;
    if (!input) return;

    isSearchSupported = Browser.isEventSupported('search', input);

    const handleSearch = (event?: Event) => {
      if (!onSearchRef.current) return;
      if (!event || !event.target || event.defaultPrevented) return;
      onSearchRef.current((event.target as HTMLInputElement).value);
    };
    const handleChange = (event: Event) => {
      const target = event.target as HTMLInputElement | null;
      if (target && target.value !== valueRef.current) {
        valueRef.current = target.value;
        setStateValue(target.value);
        onSearchRef.current?.(target.value);
      }
    };

    if (isSearchSupported) input.addEventListener('search', handleSearch);
    input.addEventListener('change', handleChange);

    return () => {
      input.removeEventListener('search', handleSearch);
      input.removeEventListener('change', handleChange);
    };
  }, []);

  const setRef = useCallback(
    (node: HTMLInputElement | null) => {
      inputElement.current = node;
      inputRef?.(node);
    },
    [inputRef]
  );

  const onClear = () => {
    // clear the field's value

    // 1. React doesn't listen for `change` events, instead it maps `input` events to `change`
    // 2. React only fires the mapped `change` event if the element's value has changed
    // 3. An input's value is, in addition to other methods, tracked by intercepting element.value = '...'
    //
    // So we have to go below the element's value setter to avoid React intercepting it,
    // only then will React treat the value as different and fire its `change` event
    //
    // https://stackoverflow.com/questions/23892547/what-is-the-best-way-to-trigger-onchange-event-in-react-js
    const nativeInputValue = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    );
    const nativeInputValueSetter = nativeInputValue
      ? nativeInputValue.set
      : undefined;
    if (nativeInputValueSetter) {
      nativeInputValueSetter.call(inputElement.current, '');
    }

    // dispatch input event
    const event = new Event('input', {
      bubbles: true,
      cancelable: false,
    });

    if (inputElement.current) {
      inputElement.current.dispatchEvent(event);
      // set focus on the search field
      inputElement.current.focus();
      inputElement.current.dispatchEvent(new Event('change'));
    }
    valueRef.current = '';
    setStateValue('');

    if (onSearch && incremental) {
      onSearch('');
    }
  };

  useImperativeHandle(ref, () => ({
    get inputElement() {
      return inputElement.current;
    },
    onClear,
  }));

  const handleKeyUp = (event: KeyboardEvent<HTMLInputElement>) => {
    setStateValue((event.target as HTMLInputElement).value);

    if (onKeyUp) {
      onKeyUp(event);
      if (event.defaultPrevented) {
        return;
      }
    }

    if (
      onSearch &&
      ((event.key !== keys.ENTER && incremental) ||
        (event.key === keys.ENTER && !isSearchSupported))
    ) {
      onSearch((event.target as HTMLInputElement).value);
    }
  };

  const value = typeof rest.value === 'string' ? rest.value : stateValue;

  // Set actual value of isClearable if value exists as well
  const isClearable = Boolean(
    _isClearable && value && !rest.readOnly && !disabled
  );

  const classes = classNames(
    'euiFieldSearch',
    {
      'euiFieldSearch-isLoading': isLoading,
      'euiFieldSearch-isClearable': isClearable,
      'euiFieldSearch-isInvalid': isInvalid,
    },
    className
  );

  const styles = useEuiMemoizedStyles(euiFieldSearchStyles);
  const cssStyles = [
    styles.euiFieldSearch,
    compressed ? styles.compressed : styles.uncompressed,
    fullWidth ? styles.fullWidth : styles.formWidth,
    (prepend || append) && styles.inGroup,
  ];

  const clearSearchButtonLabel = useEuiI18n(
    'euiFieldSearch.clearSearchButtonLabel',
    'Clear search input'
  );

  return (
    <EuiFormControlLayout
      icon="magnify"
      fullWidth={fullWidth}
      isLoading={isLoading}
      isInvalid={isInvalid}
      isDisabled={disabled}
      clear={
        isClearable
          ? {
              onClick: onClear,
              'aria-label': clearSearchButtonLabel,
              'data-test-subj': 'clearSearchButton',
            }
          : undefined
      }
      compressed={compressed}
      append={append}
      prepend={prepend}
    >
      <EuiValidatableControl isInvalid={isInvalid}>
        <input
          type="search"
          id={id}
          name={name}
          placeholder={placeholder}
          className={classes}
          css={cssStyles}
          onKeyUp={handleKeyUp}
          disabled={disabled}
          ref={setRef}
          {...rest}
        />
      </EuiValidatableControl>
    </EuiFormControlLayout>
  );
});

EuiFieldSearch.displayName = 'EuiFieldSearch';
