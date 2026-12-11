---
title: Date picker range
description: 'Let users pick a start and end date in one control.'
docs_path: date-picker-range
---

# Date picker range

`EuiDatePickerRange` joins two `EuiDatePicker` components into one date range control. Pass them as `startDateControl` and `endDateControl`.

<!-- eui-story id="forms-euidatepickerrange--documentation" label="EuiDatePickerRange" height="340" -->

## Usage

- You control the state of each date picker. Date props such as `showTimeSelect`, `minDate` and `maxDate` go on the individual pickers.
- Set `startDate` and `endDate` on both pickers so the calendar shows the range.
- Shared props such as `compressed`, `fullWidth`, `isInvalid`, `isLoading`, `readOnly`, `prepend` and `append` go on `EuiDatePickerRange`.
- `inline` shows both calendars in the page. It ignores `iconType`, `fullWidth`, `prepend` and `append`. Use `shadow={false}` to remove the shadow.
- `isCustom` stops `EuiDatePickerRange` from applying props to the pickers.
- To give users feedback on allowed values, update `minDate` and `maxDate` from the other picker's value and set `isInvalid` on the range.

## Guidelines

- Give each date picker an accessible name, for example "Start date" and "End date".
- Need relative time, suggested ranges or refresh intervals? Use `EuiSuperDatePicker`.

## API

<!-- eui-api definitions="EuiDatePickerRange:date_picker/date_picker_range" -->

## Related guidance

- [Date picker](/docs/components/date-picker/)
- [Super date picker](/docs/components/super-date-picker/)
