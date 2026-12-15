---
title: Date picker
description: 'Let users pick a single date and optionally a time.'
docs_path: date-picker
---

# Date picker

`EuiDatePicker` is the foundational component that all other EUI date and time controls are built upon. It uses `moment` for all of its formatting, and a forked and modified version of `react-datepicker` for accessibility.

At minimum, it needs the `selected` and `onChange` props.

<!-- eui-story id="forms-euidatepicker--basic" label="EuiDatePicker" height="340" controls="compressed,disabled,fullWidth,isInvalid,isLoading,readOnly" -->

## Types

`EuiDatePicker` picks a date, a time or both. For a start and end date in one control, use [Date picker range](/docs/components/date-picker-range/). For relative ranges and quick select, use [Super date picker](/docs/components/super-date-picker/).

## Usage

### Date picker states

The input matches the other form controls and supports the same states:

- `compressed` and `fullWidth` change the size.
- `prepend` and `append` add content before and after the input.
- `onClear` adds a button that clears the input. Set the selected date to `null` in the handler.
- `isInvalid` marks the input invalid. It is also set when `selected` is an invalid moment date. To show error text, wrap the picker in an `EuiFormRow`, set `isInvalid` on it and pass an array to `error` when there are several errors.
- `isLoading`, `readOnly` and `disabled` set the other states.

### Time selection

Two props control time selection. `showTimeSelect` shows a time list next to the calendar. `showTimeSelectOnly` hides the calendar, so the time list is the only thing users see. Set `dateFormat` and `timeFormat` to match the mode, for example `HH:mm` for both with a 24-hour clock. When you use `showTimeSelect` with the default `dateFormat`, the `timeFormat` is added to it.

`injectTimes` adds extra times to the time list.

<!-- eui-story id="forms-euidatepicker--time-selection" label="EuiDatePicker time selection" height="350" -->

### Locale

Set `locale`, `timeFormat` and `dateFormat` to format the date and time. `dateFormat` takes any `moment()` notation. See [Date format by country](https://en.wikipedia.org/wiki/Date_format_by_country) for formatting examples.

<!-- eui-story id="forms-euidatepicker--with-locale" label="EuiDatePicker locale" height="340" -->

:::{warning}
Moment loads the locale on demand when it is used. Bundlers that do not support dynamic `require` statements must import the locale explicitly, for example `import 'moment/locale/zh-cn'`.
:::

### Only allow specific dates and times

Use `minDate`, `maxDate`, `minTime` and `maxTime` to set the range that `selected` must fall into. Use `excludeDates` and `excludeTimes` to disallow specific dates and times. Use `includeDates` to allow only specific dates. Use `filterDate` to pass a function that decides for each date, for example to allow only weekdays.

<!-- eui-story id="forms-euidatepicker--limited-choices" label="EuiDatePicker limited choices" height="360" -->

### Open to a specific date

Use `openToDate` to set the month the calendar opens to when nothing is selected, for example `moment('1993-09-28')`.

<!-- eui-story id="forms-euidatepicker--open-to-date" label="EuiDatePicker open to date" height="340" -->

### Custom input

Use `customInput` to pass your own element that triggers the calendar. It must be a component that forwards its `ref`, because the date picker uses the ref behind the scenes. It receives `onClick` and `value`, for example to render an `EuiButton` that shows the date.

<!-- eui-story id="forms-euidatepicker--custom-input" label="EuiDatePicker custom input" height="340" -->

### UTC offsets

Use `utcOffset` to apply an offset to the date and time. The value is in minutes.

<!-- eui-story id="forms-euidatepicker--with-utc-offset" label="EuiDatePicker UTC offset" height="350" -->

### Inline display

Use `inline` to show the calendar directly in the page instead of in a popover. It does not render `iconType` or `fullWidth`. If you do not need the default inline shadow, set `shadow={false}`.

<!-- eui-story id="forms-euidatepicker--inline" label="EuiDatePicker inline" height="296" -->

### Custom classes

Pass custom classes to different parts of the calendar and input:

- `className` goes to the input.
- `calendarClassName` goes to the calendar.
- `dayClassName` is a function that returns a class for specified days.
- `popperClassName` goes to the popover.

## Guidelines

### Accessible name

Give every date picker an accessible name with `aria-label` or an `EuiFormRow` label.

### Labels

Avoid long labels, but don't sacrifice clarity. Say what the field is in the label. Put additional information in help text and tooltips. Don't put everything in the label, it is hard to scan.

### Hint text

Place hints and instructions outside the field, in help text, so they are always visible. Keep them short, two sentences at most, written as complete sentences with ending punctuation. Use hint text to:

- Explain why you are asking a certain question.
- Give clarifying details on what to type.
- Tell the user where to find the information you are asking for.

Put hints and errors in help text and set `isInvalid` on `EuiFormRow`. Do not put them in the label or placeholder.

<!-- eui-story id="forms-euidatepicker--with-help-text" label="EuiDatePicker help text" height="120" -->

### Placeholder text

Use `placeholder` to describe the expected value or to give a useful example. It shows only when no date is selected. Add it in addition to the label and help text, not as a replacement. Omit it if it adds no value, and keep it short. Don't start it with "for example" or "e.g.", and don't use text such as "Type here".

<!-- eui-story id="forms-euidatepicker--with-placeholder" label="EuiDatePicker placeholder" height="100" -->

## API

<!-- eui-api definitions="EuiDatePicker:date_picker/date_picker" -->

## Related guidance

- [Date picker range](/docs/components/date-picker-range/)
- [Super date picker](/docs/components/super-date-picker/)
