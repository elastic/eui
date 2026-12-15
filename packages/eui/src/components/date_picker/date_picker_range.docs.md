---
title: Date picker range
description: 'Let users pick a start and end date in one control.'
docs_path: date-picker-range
---

# Date picker range

To create a single date range control, use `EuiDatePickerRange` and pass individual `EuiDatePicker` components as `startDateControl` and `endDateControl`.

<!-- eui-story id="forms-euidatepickerrange--basic" label="EuiDatePickerRange" height="340" controls="compressed,fullWidth,isInvalid" -->

## Types

`EuiDatePickerRange` picks a start and an end date. For a single date or time, use [Date picker](/docs/components/date-picker/). For relative time, suggested date ranges and refresh intervals, use [Super date picker](/docs/components/super-date-picker/).

## Usage

### State

You control the state of each date picker. Set `startDate` and `endDate` on both pickers so the calendar shows the range between them.

### Date props and shared props

Date-specific props such as `showTimeSelect`, `minDate` and `maxDate` go on the individual date pickers. Shared props go on `EuiDatePickerRange`, which applies them to both pickers: `compressed`, `fullWidth`, `isInvalid`, `isLoading`, `readOnly`, `disabled`, `prepend` and `append`.

Use `iconType` and `iconSide` to change the icon, or set `iconType={false}` to remove it. Use `delimiter` to change the content between the two inputs.

### Inline display

Use `inline` to show both calendars directly in the page instead of in a popover. It ignores `iconType`, `fullWidth`, `prepend` and `append`. If you do not need the default inline shadow, set `shadow={false}`. The example below shows both inline calendars.

<!-- eui-story id="forms-euidatepickerrange--inline-calendars" label="EuiDatePickerRange inline" height="296" -->

### Dynamic `minDate` and `maxDate`

Set `minDate` and `maxDate` on each picker and update them from `startDate` and `endDate`. Users then get immediate feedback on which range values are allowed. Set `isInvalid` on the range when the values do not fit. The example below does this.

<!-- eui-story id="forms-euidatepickerrange--linked-range" label="EuiDatePickerRange linked range" height="340" -->

### Custom pickers

`isCustom` stops `EuiDatePickerRange` from applying props to the date pickers. Set the props you need on each picker yourself, as the example does with `compressed`.

<!-- eui-story id="forms-euidatepickerrange--custom-pickers" label="EuiDatePickerRange custom pickers" height="340" -->

## Guidelines

### Accessible names

Give each date picker an accessible name, for example "Start date" and "End date", with `aria-label`.

:::{tip}
For relative time, suggested date ranges or refresh intervals, use [Super date picker](/docs/components/super-date-picker/).
:::

## API

<!-- eui-api definitions="EuiDatePickerRange:date_picker/date_picker_range" -->

## Related guidance

- [Date picker](/docs/components/date-picker/)
- [Super date picker](/docs/components/super-date-picker/)
