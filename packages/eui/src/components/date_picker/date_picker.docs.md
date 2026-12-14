---
title: Date picker
description: 'Let users pick a single date and optionally a time.'
docs_path: date-picker
---

# Date picker

`EuiDatePicker` is the base of EUI's date and time controls. It uses `moment` for formatting and a fork of `react-datepicker` for accessibility. It needs `selected` and `onChange`.

<!-- eui-story id="forms-euidatepicker--documentation" label="EuiDatePicker" height="340" controls="compressed,fullWidth,isInvalid" -->

## Types

`EuiDatePicker` picks a date, a time or both. For a start and end date in one control, use [Date picker range](/docs/components/date-picker-range/). For relative ranges and quick select, use [Super date picker](/docs/components/super-date-picker/).

## Usage

### Time

`showTimeSelect` shows a time list next to the calendar. `showTimeSelectOnly` shows only the time list. Match `dateFormat` and `timeFormat` to the mode. `injectTimes` adds extra times to the list.

### Formatting

Set `locale`, `dateFormat` and `timeFormat` for formatting. `dateFormat` takes any `moment()` notation.

:::{warning}
Moment loads locales on demand. Bundlers without dynamic `require` must import the locale, for example `import 'moment/locale/zh-cn'`.
:::

### Limiting choices

Limit choices with `minDate`, `maxDate`, `minTime`, `maxTime`, `excludeDates`, `excludeTimes`, `includeDates` and `filterDate`.

### Initial month and time zone

`openToDate` sets the month shown when nothing is selected. `utcOffset` applies an offset to the date and time.

### Inline calendar and custom input

`inline` shows the calendar in the page instead of a popover. Use `shadow={false}` to remove the inline shadow. Pass `customInput` to replace the input. The example below shows the inline calendar.

<!-- eui-story id="forms-euidatepicker--documentation-inline" label="EuiDatePicker inline" height="296" -->

### Class names

`className` goes to the input, `calendarClassName` to the calendar, `dayClassName` to specified days and `popperClassName` to the popover.

## Guidelines

### Accessible name

Give every date picker an accessible name with `aria-label` or an `EuiFormRow` label.

### Hints and errors

Put hints and errors in help text and set `isInvalid` on `EuiFormRow`. Do not put them in the label or placeholder.

## API

<!-- eui-api definitions="EuiDatePicker:date_picker/date_picker" -->

## Related guidance

- [Date picker range](/docs/components/date-picker-range/)
- [Super date picker](/docs/components/super-date-picker/)
