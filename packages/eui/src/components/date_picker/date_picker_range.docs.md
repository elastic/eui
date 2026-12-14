---
title: Date picker range
description: 'Let users pick a start and end date in one control.'
docs_path: date-picker-range
---

# Date picker range

`EuiDatePickerRange` joins two `EuiDatePicker` components into one date range control. Pass them as `startDateControl` and `endDateControl`.

<!-- eui-story id="forms-euidatepickerrange--documentation" label="EuiDatePickerRange" height="340" controls="compressed,fullWidth,isInvalid" -->

## Usage

### State

You control the state of each date picker. Set `startDate` and `endDate` on both pickers so the calendar shows the range.

### Props

Date props such as `showTimeSelect`, `minDate` and `maxDate` go on the individual pickers. Shared props such as `compressed`, `fullWidth`, `isInvalid`, `isLoading`, `readOnly`, `prepend` and `append` go on `EuiDatePickerRange`.

### Inline calendars

`inline` shows both calendars in the page. It ignores `iconType`, `fullWidth`, `prepend` and `append`. Use `shadow={false}` to remove the shadow. The example below shows both inline calendars.

<!-- eui-story id="forms-euidatepickerrange--documentation-inline" label="EuiDatePickerRange inline" height="296" -->

### Custom pickers

`isCustom` stops `EuiDatePickerRange` from applying props to the pickers.

### Feedback on allowed values

To guide users, update `minDate` and `maxDate` from the other picker's value. Set `isInvalid` on the range when the values do not fit. The example below does this.

<!-- eui-story id="forms-euidatepickerrange--documentation-linked-range" label="EuiDatePickerRange linked range" height="340" -->

## Guidelines

Give each date picker an accessible name, for example "Start date" and "End date".

:::{tip}
For relative time, suggested date ranges or refresh intervals, use [Super date picker](/docs/components/super-date-picker/).
:::

## API

<!-- eui-api definitions="EuiDatePickerRange:date_picker/date_picker_range" -->

## Related guidance

- [Date picker](/docs/components/date-picker/)
- [Super date picker](/docs/components/super-date-picker/)
