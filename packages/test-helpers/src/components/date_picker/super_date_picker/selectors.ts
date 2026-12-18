/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/**
 * Stable selectors for
 * {@link https://eui.elastic.co/docs/components/forms/date-and-time/super-date-picker/|EuiSuperDatePicker}.
 * `*_SELECTOR` values are CSS, `*_CLASS` values are class names to check for
 * membership, `*_TEST_SUBJ` values are `data-test-subj` names EUI sets itself.
 */
export const EuiSuperDatePickerSelectors = {
  /** The `<div>` carrying the consumer's `data-test-subj`. */
  ROOT_SELECTOR: '.euiSuperDatePicker',
  /** Set on the root while the chosen range has not been applied yet. */
  NEEDS_UPDATING_CLASS: 'euiSuperDatePicker--needsUpdating',

  /** The calendar button that opens the quick select popover. */
  QUICK_MENU_BUTTON_TEST_SUBJ: 'superDatePickerToggleQuickMenuButton',
  /** The quick select popover panel, rendered in a portal. */
  QUICK_MENU_TEST_SUBJ: 'superDatePickerQuickMenu',
  /** Prefix of a commonly used range link, followed by the label with its first space replaced by `_`. */
  COMMONLY_USED_TEST_SUBJ_PREFIX: 'superDatePickerCommonlyUsed_',
  /** The button showing the pretty duration, for example "Last 15 minutes". Absent once the start and end buttons are shown. */
  SHOW_DATES_BUTTON_TEST_SUBJ: 'superDatePickerShowDatesButton',
  /** The button showing the start date, opens the start popover. */
  START_BUTTON_TEST_SUBJ: 'superDatePickerstartDatePopoverButton',
  /** The button showing the end date, opens the end popover. */
  END_BUTTON_TEST_SUBJ: 'superDatePickerendDatePopoverButton',
  /** The "Absolute" tab inside a start or end popover. */
  ABSOLUTE_TAB_TEST_SUBJ: 'superDatePickerAbsoluteTab',
  /** The "Relative" tab inside a start or end popover. */
  RELATIVE_TAB_TEST_SUBJ: 'superDatePickerRelativeTab',
  /** The "Now" tab inside a start or end popover. */
  NOW_TAB_TEST_SUBJ: 'superDatePickerNowTab',
  /** The text input of the "Absolute" tab. */
  ABSOLUTE_INPUT_TEST_SUBJ: 'superDatePickerAbsoluteDateInput',
  /** The "Update" or "Refresh" button. Absent when `showUpdateButton` is false. */
  APPLY_BUTTON_TEST_SUBJ: 'superDatePickerApplyTimeButton',
  /** The auto refresh toggle inside the quick select popover. */
  REFRESH_TOGGLE_TEST_SUBJ: 'superDatePickerToggleRefreshButton',
  /** The auto refresh interval input inside the quick select popover. */
  REFRESH_INTERVAL_INPUT_TEST_SUBJ: 'superDatePickerRefreshIntervalInput',
  /** The auto refresh unit select inside the quick select popover. */
  REFRESH_INTERVAL_UNITS_TEST_SUBJ: 'superDatePickerRefreshIntervalUnitsSelect',
};
