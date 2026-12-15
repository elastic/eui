/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  Component,
  MouseEventHandler,
  Ref,
  useState,
  useCallback,
  RefCallback,
} from 'react';
import classNames from 'classnames';
import type { Moment } from 'moment';

import { useCombinedRefs, useEuiMemoizedStyles } from '../../services';
import { EuiI18nConsumer } from '../context';
import { CommonProps } from '../common';
import { PopoverAnchorPosition } from '../popover';
import {
  EuiFormControlLayout,
  EuiFormControlLayoutProps,
  useEuiValidatableControl,
} from '../form';
import { EuiFormControlLayoutIconsProps } from '../form/form_control_layout/form_control_layout_icons';

import { ReactDatePicker, ReactDatePickerProps } from './react-datepicker';
import { euiReactDatePickerStyles } from './react_date_picker.styles';
import { euiDatePickerStyles } from './date_picker.styles';

export const euiDatePickerDefaultDateFormat = 'MM/DD/YYYY';
export const euiDatePickerDefaultTimeFormat = 'hh:mm A';

// EuiDatePicker only supports a subset of props from react-datepicker.
const unsupportedProps = [
  // We don't want to show multiple months next to each other
  'monthsShown',
  // There is no need to show week numbers
  'showWeekNumbers',
  // Our css adapts to height, no need to fix it
  'fixedHeight',
  // We force the month / year selection UI. No need to configure it
  'dropdownMode',
  // Short month is unnecessary. Our UI has plenty of room for full months
  'useShortMonthInDropdown',
  // The today button is not needed. This should always be external to the calendar
  'todayButton',
  // We hide the time caption, so there is no need to overwrite its text
  'timeCaption',
  // We always want keyboard accessibility on
  'disabledKeyboardNavigation',
  // This is easy enough to do. It can conflict with isLoading state
  'isClearable',
  // There is no reason to launch the datepicker in its own modal. Can always build these ourselves
  'withPortal',
  // Causes Error: Cannot read property 'clone' of undefined
  'showMonthYearDropdown',
  // We overridde this with `popoverPlacement`
  'popperPlacement',
  // An internal EUI styling concern that consumers shouldn't need to access
  'defaultInputProps',
] as const;

type UnsupportedProps = (typeof unsupportedProps)[number];

interface EuiExtendedDatePickerProps
  extends Omit<ReactDatePickerProps, UnsupportedProps> {
  /**
   * Called with each day as a Moment. Return a class name to add to that day, or `null` for none.
   */
  dayClassName?: (date: Moment) => string | null;

  /**
   * Stretches the input to the width of its container. Ignored when `inline` is set.
   */
  fullWidth?: boolean;
  /**
   * Renders the input with a compressed height. Ignored when `inline` is set.
   */
  compressed?: boolean;

  /**
   * Ref to the underlying react-datepicker instance. Its `input` property is the input element.
   */
  inputRef?: Ref<Component<ReactDatePickerProps, any, any>>;

  /**
   * Marks the input as invalid and applies error styling. Also set when `selected` is an invalid Moment.
   */
  isInvalid?: boolean;

  /**
   * Shows a loading spinner in the input. Has no effect with `controlOnly`.
   */
  isLoading?: boolean;

  /**
   * Called when the clear icon is clicked. The icon shows only when `selected` is set and the picker is not `disabled`. Reset `selected` in the handler.
   */
  onClear?: MouseEventHandler<HTMLButtonElement>;

  /**
   * Date the calendar shows when opened, instead of the month of `selected` or the current month.
   */
  openToDate?: Moment;

  /**
   * Placeholder text shown in the input while it is empty.
   */
  placeholder?: string;

  /**
   * Renders the calendar directly on the page instead of in a popover. Ignores `iconType`, `fullWidth`, `compressed`, `prepend` and `append`.
   */
  inline?: boolean;

  /**
   * Shows a shadow around the inline calendar. Only applies with `inline`.
   */
  shadow?: boolean;

  /**
   * Shows an icon in the input. Not shown with `inline` or `customInput`.
   */
  showIcon?: boolean;

  /**
   * Replaces the default `calendar` icon, or `clock` when `showTimeSelectOnly` is set. Needs `showIcon`.
   */
  iconType?: EuiFormControlLayoutIconsProps['icon'];

  /**
   * Where the calendar popover opens relative to the input, using the same values as `EuiPopover`'s `anchorPosition`. Not used with `inline`.
   */
  popoverPlacement?: PopoverAnchorPosition;

  /**
   * Creates an input group with element(s) coming after the input. Ignored with `inline` or `controlOnly`.
   */
  append?: EuiFormControlLayoutProps['append'];
  /**
   * Creates an input group with element(s) coming before the input. Ignored with `inline` or `controlOnly`.
   */
  prepend?: EuiFormControlLayoutProps['prepend'];

  /**
   * Renders only the input without the form control layout wrapper, so `iconType`, `prepend`, `append`, `isLoading` and `onClear` have no effect. Meant for use inside `EuiFormControlLayoutDelimited`.
   */
  controlOnly?: boolean;
}

export type EuiDatePickerProps = CommonProps & EuiExtendedDatePickerProps;

/**
 * Date and time picker with a text input and a calendar popover, or an inline calendar.
 *
 * @example
 * ```tsx
 * const [selected, setSelected] = useState(moment());
 *
 * <EuiDatePicker
 *   aria-label="Date"
 *   onChange={(date) => date && setSelected(date)}
 *   selected={selected}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/date-picker/|EuiDatePicker documentation}
 * @see {@link https://eui.elastic.co/docs/components/date-picker.md|EuiDatePicker documentation as Markdown, for agents}
 */
export const EuiDatePicker: FunctionComponent<EuiDatePickerProps> = ({
  adjustDateOnChange = true,
  append,
  calendarClassName,
  className,
  compressed,
  controlOnly,
  customInput,
  'data-test-subj': dataTestSubj,
  dateFormat = euiDatePickerDefaultDateFormat,
  dayClassName,
  disabled,
  excludeDates,
  filterDate,
  fullWidth = false,
  iconType,
  injectTimes,
  inline,
  inputRef,
  isInvalid: _isInvalid,
  isLoading,
  locale,
  maxDate,
  maxTime,
  minDate,
  minTime,
  onChange,
  onClear,
  openToDate,
  placeholder,
  popperClassName,
  popoverPlacement = 'downLeft',
  prepend,
  readOnly,
  selected,
  shadow = true,
  shouldCloseOnSelect = true,
  showIcon = true,
  showTimeSelect = false,
  showTimeSelectOnly,
  timeFormat = euiDatePickerDefaultTimeFormat,
  utcOffset,
  ...rest
}) => {
  // Check for whether the passed `selected` moment date is valid
  const isInvalid =
    _isInvalid || (selected?.isValid?.() === false ? true : undefined);

  const styles = useEuiMemoizedStyles(euiDatePickerStyles);
  const cssStyles = [
    styles.euiDatePicker,
    ...(inline
      ? [
          styles.inline.inline,
          isInvalid && !(disabled || readOnly) && styles.inline.invalid,
          shadow ? styles.inline.shadow : styles.inline.noShadow,
          disabled && styles.inline.disabled,
          readOnly && styles.inline.readOnly,
        ]
      : []),
  ];
  const calendarStyles = useEuiMemoizedStyles(euiReactDatePickerStyles);

  const classes = classNames('euiDatePicker', className);

  // Passed to the default EuiFieldText input, not passed to custom inputs
  const defaultInputProps =
    !inline && !customInput ? { compressed, fullWidth } : undefined;

  // In case the consumer did not alter the default date format but wants
  // to add the time select, we append the default time format
  let fullDateFormat = dateFormat;
  if (showTimeSelect && dateFormat === euiDatePickerDefaultDateFormat) {
    fullDateFormat = `${dateFormat} ${timeFormat}`;
  }

  // Set an internal ref on ReactDatePicker's `input` so we can set its :invalid state via useEuiValidatableControl
  const [inputValidityRef, _setInputValidityRef] =
    useState<HTMLInputElement | null>(null);
  const setInputValidityRef = useCallback<
    RefCallback<Component & { input: HTMLInputElement }>
  >((ref) => {
    _setInputValidityRef(ref?.input || null);
  }, []);
  useEuiValidatableControl({ isInvalid, controlEl: inputValidityRef });
  const inputRefs = useCombinedRefs([inputRef, setInputValidityRef]);

  const control = (
    <EuiI18nConsumer>
      {({ locale: contextLocale }) => {
        return (
          <ReactDatePicker
            adjustDateOnChange={adjustDateOnChange}
            calendarClassName={classNames(
              calendarClassName,
              calendarStyles.euiReactDatePicker
            )}
            className={classes}
            defaultInputProps={defaultInputProps}
            customInput={customInput}
            dateFormat={fullDateFormat}
            dayClassName={dayClassName}
            disabled={disabled}
            readOnly={readOnly}
            excludeDates={excludeDates}
            filterDate={filterDate}
            injectTimes={injectTimes}
            inline={inline}
            locale={locale || contextLocale}
            maxDate={maxDate}
            maxTime={maxTime}
            minDate={minDate}
            minTime={minTime}
            onChange={onChange}
            openToDate={openToDate}
            placeholderText={placeholder}
            popperClassName={popperClassName}
            ref={inputRefs}
            selected={selected}
            shouldCloseOnSelect={shouldCloseOnSelect}
            showMonthDropdown
            showTimeSelect={showTimeSelectOnly ? true : showTimeSelect}
            showTimeSelectOnly={showTimeSelectOnly}
            showYearDropdown
            timeFormat={timeFormat}
            utcOffset={utcOffset}
            yearDropdownItemNumber={7}
            accessibleMode={!(disabled || readOnly)}
            popperPlacement={popoverPlacement}
            data-test-subj={dataTestSubj}
            {...rest}
          />
        );
      }}
    </EuiI18nConsumer>
  );

  if (controlOnly) return control;

  let optionalIcon: EuiFormControlLayoutIconsProps['icon'];
  if (inline || customInput || !showIcon) {
    optionalIcon = undefined;
  } else if (iconType) {
    optionalIcon = iconType;
  } else if (showTimeSelectOnly) {
    optionalIcon = 'clock';
  } else {
    optionalIcon = 'calendar';
  }

  return (
    <span css={cssStyles} className={classes} data-test-subj={dataTestSubj}>
      <EuiFormControlLayout
        icon={optionalIcon}
        clear={
          selected && !disabled && onClear
            ? {
                onClick: onClear,
                'data-test-subj': dataTestSubj
                  ? `${dataTestSubj}-clear`
                  : undefined,
              }
            : undefined
        }
        isLoading={isLoading}
        isInvalid={isInvalid}
        isDisabled={disabled}
        readOnly={readOnly}
        {...(inline
          ? {
              isDelimited: true,
              iconsPosition: 'static',
            }
          : {
              fullWidth,
              compressed,
              append,
              prepend,
              css: (append || prepend) && styles.inGroup,
            })}
      >
        {control}
      </EuiFormControlLayout>
    </span>
  );
};
