/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

// Type definitions for react-datepicker 1.8
// Project: https://github.com/Hacker0x01/react-datepicker
// Definitions by: Rajab Shakirov <https://github.com/radziksh>,
//                 Andrey Balokha <https://github.com/andrewBalekha>,
//                 Greg Smith <https://github.com/smrq>,
//                 Platon Pronko <https://github.com/Rogach>
//                 Roy Xue <https://github.com/royxue>
//                 Koala Human <https://github.com/KoalaHuman>
//                 Sean Kelley <https://github.com/seansfkelley>
//                 Justin Grant <https://github.com/justingrant>
// Definitions: https://github.com/DefinitelyTyped/DefinitelyTyped
// TypeScript Version: 2.8

import * as React from 'react';
import * as moment from 'moment';

import type { EuiPopoverProps, PopoverAnchorPosition } from '../../../popover';
import type { EuiFieldTextProps } from '../../../form/field_text';

export interface ReactDatePickerProps {
  /**
   * Whether changing the month or year (dropdowns, keyboard navigation) also selects the date and calls `onChange`. When false, it only moves the focused date.
   */
  adjustDateOnChange?: boolean;
  /**
   * Makes the calendar focusable and traps focus in the open popover, with screen reader instructions. `EuiDatePicker` turns it on unless `disabled` or `readOnly`.
   */
  accessibleMode?: boolean;
  /**
   * Calls `onChange` even when the picked date and time equal the current `selected`.
   */
  allowSameDay?: boolean;
  /**
   * Sets the `autocomplete` attribute of the input.
   */
  autoComplete?: string;
  /**
   * Focuses the input when it mounts.
   */
  autoFocus?: boolean;

  /**
   * Optional class added to the calendar portion of datepicker
   */
  calendarClassName?: string;
  children?: React.ReactNode;

  /**
   * Adds a class to the wrapper element and to the input. Only the input gets it with `controlOnly`.
   */
  className?: string;
  defaultInputProps?: Partial<EuiFieldTextProps>;

  /**
   * Replaces the text input with a custom element, such as a button. It receives `value`, `onClick`, `onChange`, `onFocus`, `onBlur`, `onKeyDown` and a ref (see `customInputRef`).
   */
  customInput?: React.ReactNode;
  /**
   * Name of the prop that passes the ref to `customInput`. Uses `ref` for a `customInput` and `inputRef` for the default input.
   */
  customInputRef?: string;

  /**
   * Moment format of the date in the input. An array lists formats accepted when parsing typed text, and the first one is used for display.
   */
  dateFormat?: string | string[];
  /**
   * Moment format of the labels in the month-year dropdown, which `EuiDatePicker` does not support, so it has no visible effect.
   */
  dateFormatCalendar?: string;
  /**
   * Called with each day as a Moment. Return a class name to add to that day, or `null` for none.
   */
  dayClassName?(date: moment.Moment): string | null;
  disabled?: boolean;
  disabledKeyboardNavigation?: boolean;
  dropdownMode?: 'scroll' | 'select';
  /**
   * End of the range shaded in the calendar. Use with `startDate`, and `selectsStart` or `selectsEnd`.
   */
  endDate?: moment.Moment | null;
  /**
   * Disables these days in the calendar. Days are compared ignoring the time.
   */
  excludeDates?: moment.Moment[];
  /**
   * Disables these times in the time list. Times are compared by hour and minute.
   */
  excludeTimes?: moment.Moment[];
  /**
   * Called with each day as a Moment. Return `false` to disable that day.
   */
  filterDate?(date: moment.Moment): boolean;
  fixedHeight?: boolean;
  /**
   * Keeps the previous and next month buttons visible even when every day in that direction is disabled.
   */
  forceShowMonthNavigation?: boolean;
  /**
   * Formats the week numbers. Week numbers are not shown by `EuiDatePicker`, so it has no visible effect.
   */
  formatWeekNumber?(date: moment.Moment): string | number;
  /**
   * Highlights these days in the calendar. Days are compared ignoring the time.
   */
  highlightDates?: moment.Moment[];
  /**
   * Sets the `id` attribute of the input.
   */
  id?: string;
  /**
   * Enables only these days and disables all others. Days are compared ignoring the time.
   */
  includeDates?: moment.Moment[];
  /**
   * Enables only these times in the time list and disables all others. Times are compared by hour and minute.
   */
  includeTimes?: moment.Moment[];
  inline?: boolean;

  /**
   * Adds times to the time list that fall between the regular `timeIntervals` steps.
   */
  injectTimes?: moment.Moment[];
  isClearable?: boolean;

  /**
   * Moment locale for month and weekday names and for parsing, such as `fr`. Falls back to the EUI i18n context locale.
   */
  locale?: moment.LocaleSpecifier;

  /**
   * Latest selectable day. Later days are disabled.
   */
  maxDate?: moment.Moment;

  /**
   * Latest selectable time in the time list. Must be set together with `minTime`.
   */
  maxTime?: moment.Moment;

  /**
   * Earliest selectable day. Earlier days are disabled.
   */
  minDate?: moment.Moment;

  /**
   * Earliest selectable time in the time list. Must be set together with `maxTime`.
   */
  minTime?: moment.Moment;
  monthsShown?: number;
  /**
   * Sets the `name` attribute of the input.
   */
  name?: string;
  /**
   * Called when focus leaves the input and the open calendar popover. The event is undefined when the popover closes.
   */
  onBlur?(event: React.FocusEvent<HTMLInputElement>): void;

  /**
   * Called with the new date, or `null` when cleared, and the event when the selection changes by typing, picking a day or time, or `adjustDateOnChange`.
   */
  onChange?(
    date: moment.Moment | null,
    event?: React.SyntheticEvent<any>
  ): void;
  /**
   * Called with the input's change event on every edit of the text, before it is parsed. Calling `event.preventDefault()` skips updating the date.
   */
  onChangeRaw?(event: React.FocusEvent<HTMLInputElement>): void;
  /**
   * Called with the event when the user clicks outside the calendar. The popover closes by itself unless `inline`.
   */
  onClickOutside?(event: React.MouseEvent<HTMLDivElement>): void;
  /**
   * Called with the event when the input receives focus.
   */
  onFocus?(event: React.FocusEvent<HTMLInputElement>): void;
  /**
   * Called with the event on every key press in the input, before the picker handles it.
   */
  onKeyDown?(event: React.KeyboardEvent<HTMLDivElement>): void;
  /**
   * Called with the new date when the displayed month changes through the month dropdown or the previous and next buttons.
   */
  onMonthChange?(date: moment.Moment): void;
  /**
   * Called with the date and event when the user picks a day or time or types a valid date, even if the value did not change.
   */
  onSelect?(date: moment.Moment, event?: React.SyntheticEvent<any>): void;
  /**
   * Called when a week number is clicked. Week numbers are not shown by `EuiDatePicker`, so it is not normally called.
   */
  onWeekSelect?(
    firstDayOfWeek: moment.Moment,
    weekNumber: string | number,
    event?: React.SyntheticEvent<any>
  ): void;
  /**
   * Called with the new date when the displayed year changes through the year dropdown.
   */
  onYearChange?(date: moment.Moment): void;
  /**
   * Date the calendar shows when opened, instead of the month of `selected` or the current month.
   */
  openToDate?: moment.Moment;
  /**
   * Shows one extra week from the following month below the weeks of the current month.
   */
  peekNextMonth?: boolean;
  /**
   * Placeholder of the input. Takes precedence over `placeholder`.
   */
  placeholderText?: string;

  /**
   * Class applied to the popup, when inline is false
   */
  popperClassName?: string;
  /**
   * Passed to the popover as its `container`, which restricts the popover's position to that element.
   */
  popperContainer?(props: { children: React.ReactNode[] }): React.ReactNode;
  popperPlacement?: PopoverAnchorPosition;
  /**
   * Props spread onto the calendar's `EuiPopover`, overriding its defaults.
   */
  popperProps?: Partial<EuiPopoverProps>;
  /**
   * Stops the calendar from opening when the input is focused or the arrow keys are pressed. Clicking the input still opens it.
   */
  preventOpenOnFocus?: boolean;
  /**
   * Makes the input read-only and prevents the calendar from opening.
   */
  readOnly?: boolean;
  /**
   * Sets the `required` attribute of the input.
   */
  required?: boolean;
  /**
   * Makes the month-year dropdown scrollable. `EuiDatePicker` does not support that dropdown, so it has no effect.
   */
  scrollableMonthYearDropdown?: boolean;
  /**
   * Makes the year dropdown list scrollable.
   */
  scrollableYearDropdown?: boolean;

  /**
   * The selected datetime (in moment format)
   */
  selected?: moment.Moment | null;
  /**
   * Marks this picker as the end of a range. Shades the days between `startDate` and the hovered day, and opens to `startDate` when nothing is selected.
   */
  selectsEnd?: boolean;
  /**
   * Marks this picker as the start of a range. Shades the days between the hovered day and `endDate`, and opens to `endDate` when nothing is selected.
   */
  selectsStart?: boolean;

  /**
   * Will close the popup on selection
   */
  shouldCloseOnSelect?: boolean;
  /**
   * Shows the previous and next month buttons in a disabled state when every day in that direction is disabled, instead of hiding them.
   */
  showDisabledMonthNavigation?: boolean;
  /**
   * Shows the month dropdown in the calendar header. `EuiDatePicker` turns it on.
   */
  showMonthDropdown?: boolean;
  showMonthYearDropdown?: boolean;

  /**
   * Show the time selection alongside the calendar
   */
  showTimeSelect?: boolean;

  /**
   * Only show the time selector, not the calendar
   */
  showTimeSelectOnly?: boolean;
  showWeekNumbers?: boolean;
  /**
   * Shows the year dropdown in the calendar header. `EuiDatePicker` turns it on.
   */
  showYearDropdown?: boolean;
  /**
   * Start of the range shaded in the calendar. Use with `endDate`, and `selectsStart` or `selectsEnd`.
   */
  startDate?: moment.Moment | null;
  /**
   * Opens the calendar when the component mounts.
   */
  startOpen?: boolean;

  /**
   * Parses typed text with Moment strict mode, so it must match `dateFormat` exactly.
   */
  strictParsing?: boolean;
  /**
   * Sets the `tabIndex` of the input.
   */
  tabIndex?: number;
  timeCaption?: string;

  /**
   * Moment format of the times in the time list. Also appended to `dateFormat` when `showTimeSelect` is on and `dateFormat` is the default.
   */
  timeFormat?: string;
  /**
   * Minutes between the options in the time list. Defaults to 30.
   */
  timeIntervals?: number;
  /**
   * Sets the `title` attribute of the input.
   */
  title?: string;
  todayButton?: string;
  useShortMonthInDropdown?: boolean;
  /**
   * Shows short weekday names, such as `Mon`, in the calendar header instead of the minimal ones, such as `Mo`.
   */
  useWeekdaysShort?: boolean;
  /**
   * UTC offset, as accepted by Moment's `utcOffset`, used to work out today's date in the calendar.
   */
  utcOffset?: number;
  /**
   * Text shown in the input. Overrides the formatted `selected` date, so you control what is displayed while typing.
   */
  value?: string;
  /**
   * Label of the week number column. Week numbers are not shown by `EuiDatePicker`, so it has no visible effect.
   */
  weekLabel?: string;
  withPortal?: boolean;
  
  /**
   * Number of years listed before and after the displayed year in the year dropdown, so `7` lists 15 years. Years outside `minDate` and `maxDate` are left out.
   */
  yearDropdownItemNumber?: number;
}
declare const ReactDatePicker: React.ClassicComponentClass<ReactDatePickerProps>;
export default ReactDatePicker;
