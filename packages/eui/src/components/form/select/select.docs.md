---
title: Select
description: 'Let users choose one option from a list with a native select element.'
docs_path: select
---

# Select

`EuiSelect` is a dropdown that renders a native HTML `<select>`. Use it to pick a single option from a list of 7 to 12 options. For fewer than 7 options, consider a radio group.

<!-- eui-story id="forms-euiselect--playground" label="EuiSelect" height="68" controls="compressed,isInvalid,isLoading" -->

## Types

`EuiSelect` uses the native select. For custom input and option displays, use [super select](/docs/components/super-select/). For more on which selection component to use, see the [component comparison](/docs/patterns/selection-controls/).

## Usage

### Options and value

Pass choices as `options`, each with a `value` and `text`. Control it with `value` and `onChange`, or use `defaultValue` for an uncontrolled select.

### No initial selection

`hasNoInitialSelection` shows an empty selection until the user picks an option. It adds an empty, selected, hidden first option.

<!-- eui-story id="forms-euiselect--no-initial-selection" label="EuiSelect with no initial selection" height="68" controls="hasNoInitialSelection" -->

### Adding content

Use `prepend` and `append` to add text or elements before or after the select. This creates an input group.

<!-- eui-story id="forms-euiselect--with-prepend-and-append" label="EuiSelect with prepend and append" height="68" -->

### States

`isInvalid` marks the select as invalid, `isLoading` shows a loading state, `disabled` disables it and `compressed` makes it shorter.

<!-- eui-story id="forms-euiselect--states" label="EuiSelect states" height="68" controls="compressed,disabled,isInvalid,isLoading" -->

### Width

`fullWidth` fills the parent. It defaults to the `fullWidth` prop of `EuiForm`.

<!-- eui-story id="forms-euiselect--full-width" label="EuiSelect full width" height="68" width="768" controls="fullWidth" -->

## Guidelines

:::{tip} Wrap your form controls in a form row
Use [`EuiFormRow`](/docs/components/form-row/) to associate the select with a label, help text and error text. `EuiFormRow` controls the `id` of its child to link it to the label and help text.
:::

When there is no visible label, set `aria-label`.

### Labels

Avoid long labels, but don't sacrifice clarity. If needed, put additional information in help text and tooltips.

- Do: say what the field is in the label, and use help text for more. For example, the label "Version" with the help text "Use the `major.minor` format. You can use wildcards `*` to span over multiple versions."
- Don't: put everything in the label, as in "Numeric version (e.g. `2.*`)". It is hard to scan.

### Hint text

Place hints and instructions outside the field so they are always visible. Keep the hint text short, two sentences at most. Use hint text to:

- Explain why you are asking a certain question: "We will only email you if there is a problem with your order."
- Give clarifying details on what to enter: "Enter the full 32-character ID."
- Tell users where to find the information you are asking for: "Find the Elasticsearch cluster ID on the main administration page of your deployment."

Help users decide by clarifying what goes in the field. Use complete sentences and ending punctuation.

## API

<!-- eui-api definitions="EuiSelect:form/select/select" -->

## Related guidance

- [Component comparison](/docs/patterns/selection-controls/)
- [Radio and radio group](/docs/components/radio-group/)
