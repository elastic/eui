/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FocusEvent,
  ReactElement,
  ReactNode,
  Ref,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import classNames from 'classnames';

import { htmlIdGenerator, keys, useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';
import { EuiI18n } from '../../i18n';
import { EuiScreenReaderOnly } from '../../accessibility';
import { EuiInputPopover, type EuiInputPopoverProps } from '../../popover';

import {
  EuiSuperSelectControl,
  type EuiSuperSelectControlProps,
} from './super_select_control';
import {
  EuiSuperSelectItem,
  type EuiSuperSelectOption,
} from './super_select_item';
import { euiSuperSelectStyles } from './super_select.styles';

enum ShiftDirection {
  BACK = 'back',
  FORWARD = 'forward',
}

// Runs synchronously on the client before paint, so the mount flag is always
// set before an interaction can schedule the deferred focus in `openPopover`.
const useMountEffect =
  typeof document === 'undefined' ? useEffect : useLayoutEffect;

export interface EuiSuperSelectRef {
  /** Opens the options list and focuses the selected option, or the first enabled one. */
  openPopover: () => void;
  /** Closes the options list and returns focus to the control button. */
  closePopover: () => void;
}

export type EuiSuperSelectProps<T = string> = CommonProps &
  Omit<
    EuiSuperSelectControlProps<T>,
    'onChange' | 'onClick' | 'onFocus' | 'onBlur' | 'options' | 'value'
  > & {
    /**
     * Options to choose from. Each needs a unique `value` and an `inputDisplay` shown in the control when selected. `dropdownDisplay` overrides what the option shows in the list.
     */
    options: Array<EuiSuperSelectOption<T>>;

    /**
     * The `value` of the currently selected option. The component is controlled, so update it in `onChange`.
     */
    valueOfSelected?: NonNullable<T>;

    /**
     * Placeholder to display when the current selected value is empty.
     */
    placeholder?: ReactNode;

    /**
     * Adds a class to every option in the dropdown list.
     */
    itemClassName?: string;

    /**
     * Called with the `value` of the option the user picks. Use it to update `valueOfSelected`.
     */
    onChange?: (value: T) => void;
    /**
     * Called when the control button receives focus, and when the options list opens and focuses an option.
     */
    onFocus?: (event?: FocusEvent) => void;
    /**
     * Called when the control button loses focus, and when the options list closes. The event is not passed on close.
     */
    onBlur?: (event?: FocusEvent) => void;

    /**
     * Keeps the options list open while `true`, including on mount. Leave unset to let the user open and close it.
     */
    isOpen?: boolean;

    /**
     * Props passed to the underlying `EuiInputPopover`, for example `repositionOnScroll` inside scrollable containers or panel styling. Does not accept `isOpen`, use the top level `isOpen` instead.
     */
    popoverProps?: Partial<CommonProps & Omit<EuiInputPopoverProps, 'isOpen'>>;
  };

const EuiSuperSelectInner = <T = string,>(
  {
    className,
    options,
    valueOfSelected,
    placeholder,
    onChange,
    onFocus,
    onBlur,
    isOpen,
    isInvalid = false,
    itemClassName,
    fullWidth = false,
    popoverProps,
    compressed = false,
    isLoading = false,
    ...rest
  }: EuiSuperSelectProps<T>,
  ref: Ref<EuiSuperSelectRef>
) => {
  const styles = useEuiMemoizedStyles(euiSuperSelectStyles);
  const itemNodes = useRef<Array<HTMLButtonElement | null>>([]);
  const isMounted = useRef(false);
  const controlButtonRef = useRef<HTMLButtonElement>(null);
  const [describedById] = useState(() =>
    htmlIdGenerator('euiSuperSelect_')('_screenreaderDescribeId')
  );
  const [isPopoverOpen, setIsPopoverOpen] = useState(isOpen || false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const setItemNode = (node: HTMLButtonElement | null, index: number) => {
    itemNodes.current[index] = node;
  };

  const focusItemAt = useCallback((index: number) => {
    itemNodes.current[index]?.focus();
  }, []);

  const openPopover = useCallback(() => {
    const indexOfSelected = options.findIndex(
      (option) => option?.value === valueOfSelected
    );
    const candidateIndex =
      valueOfSelected != null && indexOfSelected >= 0 ? indexOfSelected : 0;

    let initialIndex = candidateIndex;

    // If the item is disabled, find the first focusable item going forward
    while (initialIndex < options.length && options[initialIndex]?.disabled) {
      initialIndex++;
    }
    if (initialIndex >= options.length) {
      initialIndex = candidateIndex;
    }

    setIsPopoverOpen(options.length > 0);
    setCurrentIndex(initialIndex);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!isMounted.current) {
          return;
        }

        focusItemAt(initialIndex);

        if (onFocus) {
          onFocus();
        }
      });
    });
  }, [options, valueOfSelected, onFocus, focusItemAt]);

  const closePopover = useCallback(() => {
    setIsPopoverOpen(false);
    setCurrentIndex(-1);

    // Refocus back to the toggling control button on popover close
    requestAnimationFrame(() => {
      controlButtonRef.current?.focus();
    });

    if (onBlur) {
      onBlur();
    }
  }, [onBlur]);

  useImperativeHandle(ref, () => ({ openPopover, closePopover }), [
    openPopover,
    closePopover,
  ]);

  const itemClicked = (value: T) => {
    closePopover();

    if (onChange) {
      onChange(value);
    }
  };

  const onSelectKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    // Mimic the ways native `<select>`s can be opened via keypress
    if (
      event.key === keys.ARROW_UP ||
      event.key === keys.ARROW_DOWN ||
      event.key === keys.SPACE
    ) {
      event.preventDefault();
      event.stopPropagation();
      openPopover();
    }
  };

  const onItemKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case keys.ESCAPE:
        // close the popover and prevent ancestors from handling
        event.preventDefault();
        event.stopPropagation();
        closePopover();
        break;

      case keys.TAB:
        // Mimic native `<select>` behavior, which selects an item on tab press
        event.preventDefault();
        event.stopPropagation();
        (event.target as HTMLButtonElement).click();
        break;

      case keys.ARROW_UP:
        event.preventDefault();
        event.stopPropagation();
        shiftFocus(ShiftDirection.BACK);
        break;

      case keys.ARROW_DOWN:
        event.preventDefault();
        event.stopPropagation();
        shiftFocus(ShiftDirection.FORWARD);
        break;
    }
  };

  const shiftFocus = (direction: ShiftDirection) => {
    if (currentIndex === -1) {
      // somehow the select options has lost focus
      focusItemAt(0);
      setCurrentIndex(0);
      return;
    }

    // Note: this component purposely does not cycle arrow key navigation
    // to match native <select> elements
    const step = direction === ShiftDirection.BACK ? -1 : 1;
    let nextIndex = currentIndex + step;
    while (nextIndex >= 0 && nextIndex < options.length) {
      if (!options[nextIndex]?.disabled) {
        focusItemAt(nextIndex);
        setCurrentIndex(nextIndex);
        return;
      }
      nextIndex += step;
    }
  };

  useMountEffect(() => {
    isMounted.current = true;
    if (isOpen) {
      openPopover();
    }

    return () => {
      isMounted.current = false;
    };
    // The class lifecycle this replaces only ran when the component mounted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const popoverClasses = classNames('euiSuperSelect', popoverProps?.className);

  const button = (
    <EuiSuperSelectControl
      options={options}
      value={valueOfSelected}
      placeholder={placeholder}
      onClick={isPopoverOpen ? closePopover : openPopover}
      onKeyDown={onSelectKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      className={className}
      fullWidth={fullWidth}
      isInvalid={isInvalid}
      compressed={compressed}
      isLoading={isLoading}
      {...rest}
      buttonRef={controlButtonRef}
      isDropdownOpen={isPopoverOpen}
    />
  );

  const items = options.map((option, index) => {
    const { value, dropdownDisplay, inputDisplay, disabled, ...optionRest } =
      option;
    if (value == null) return;

    return (
      <EuiSuperSelectItem
        key={index}
        /* NOTE: This should rather use "li" to align select-like behavior. But the current
          implementation relies on the interactive and focusable item for the navigation.
          This will require additional refactoring to adjust but we might want to decide first
          if the effort is worth it, considering the unification plans for selection components
          as part of OneSelect (https://github.com/elastic/eui/issues/8808).
          */
        element="button"
        id={String(value)}
        className={itemClassName}
        checked={valueOfSelected === value ? 'on' : undefined}
        isSelected={valueOfSelected === value}
        isFocused={currentIndex === index}
        isSingleSelection
        isDisabled={disabled}
        textWrap="wrap"
        onClick={() => itemClicked(value)}
        onKeyDown={onItemKeyDown}
        ref={(node: HTMLButtonElement | null) => setItemNode(node, index)}
        aria-selected={valueOfSelected === value}
        {...optionRest}
      >
        {dropdownDisplay || inputDisplay}
      </EuiSuperSelectItem>
    );
  });

  const ariaActiveDescendant =
    options[currentIndex]?.value != null
      ? String(options[currentIndex].value)
      : undefined;

  return (
    <EuiInputPopover
      closePopover={closePopover}
      panelPaddingSize="none"
      {...popoverProps}
      className={popoverClasses}
      isOpen={isOpen || isPopoverOpen}
      input={button}
      fullWidth={fullWidth}
      disableFocusTrap // This component handles its own focus manually
    >
      <EuiScreenReaderOnly>
        <p id={describedById}>
          <EuiI18n
            token="euiSuperSelect.screenReaderAnnouncement"
            default="You are in a form selector and must select a single option.
              Use the Up and Down arrow keys to navigate or Escape to close."
          />
        </p>
      </EuiScreenReaderOnly>
      <EuiI18n token="euiSuperSelect.ariaLabel" default="Select listbox">
        {(ariaLabel: string) => (
          <div
            aria-label={ariaLabel}
            aria-describedby={describedById}
            css={styles.euiSuperSelect__listbox}
            className="euiSuperSelect__listbox eui-scrollBar"
            role="listbox"
            aria-activedescendant={ariaActiveDescendant}
            tabIndex={0}
          >
            {items}
          </div>
        )}
      </EuiI18n>
    </EuiInputPopover>
  );
};

/**
 * A select-like dropdown whose options can render rich content, such as icons or descriptions. Pass a `ref` to get `openPopover` and `closePopover` methods.
 *
 * @example
 * ```tsx
 * const options = [
 *   { value: 'option-1', inputDisplay: 'Option 1' },
 *   { value: 'option-2', inputDisplay: 'Option 2' },
 *   { value: 'option-3', inputDisplay: 'Option 3' },
 * ];
 *
 * const [value, setValue] = useState('option-1');
 *
 * <EuiSuperSelect
 *   aria-label="Choose an option"
 *   onChange={setValue}
 *   options={options}
 *   valueOfSelected={value}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/super-select/|EuiSuperSelect documentation}
 * @see {@link https://eui.elastic.co/docs/components/super-select.md|EuiSuperSelect documentation as Markdown, for agents}
 */
export const EuiSuperSelect = forwardRef(EuiSuperSelectInner) as (<T = string>(
  props: EuiSuperSelectProps<T> & { ref?: Ref<EuiSuperSelectRef> }
) => ReactElement) & { displayName?: string };

EuiSuperSelect.displayName = 'EuiSuperSelect';
