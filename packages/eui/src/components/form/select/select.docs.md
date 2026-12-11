---
title: Select
description: 'Let users choose one option from a list with a native select element.'
docs_path: select
---

# Select

`EuiSelect` is a dropdown that renders a native HTML `<select>`. Use it to pick a single option from a list of 7 to 12 options. For fewer than 7 options, consider a radio group.

<!-- eui-story id="forms-euiselect--documentation" label="EuiSelect" height="68" -->

## Usage

- Pass choices as `options`, each with a `value` and `text`.
- Control it with `value` and `onChange`, or use `defaultValue` for an uncontrolled select.
- `hasNoInitialSelection` shows an empty selection until the user picks an option.
- Use `prepend` and `append` to add text or elements before or after the select.
- `isInvalid` marks the select as invalid, `isLoading` shows a loading state and `compressed` makes it shorter.
- `fullWidth` fills the parent. It defaults to the `fullWidth` prop of `EuiForm`.

## Guidelines

- Wrap the select in `EuiFormRow` to add a label, help text and error text. `EuiFormRow` sets the `id` of its child.
- When there is no visible label, set `aria-label`.

## API

<!-- eui-api definitions="EuiSelect:form/select/select" -->

## Related guidance

- [Component comparison](/docs/components/forms/selection/overview/)
- [Radio and radio group](/docs/components/radio-group/)
