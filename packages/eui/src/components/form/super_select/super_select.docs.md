---
title: Super select
description: 'Let users choose one option from a popover list with custom input and option displays.'
docs_path: super-select
---

# Super select

`EuiSuperSelect` is an alternative to `EuiSelect` that lets you customize how the input and the options look. It renders a select-style button that opens a popover with selectable items.

<!-- eui-story id="forms-euisuperselect--basic" label="EuiSuperSelect" height="320" controls="compressed,fullWidth,isInvalid,isLoading" -->

## Types

For a native `<select>`, use [select](/docs/components/select/). For more on which selection component to use, see the [component comparison](/docs/patterns/selection-controls/).

## Usage

### Options

Pass `options`, an array of objects with:

- `value`: a unique value for the option.
- `inputDisplay`: what the input shows when the option is selected.
- `dropdownDisplay`: optional. What the popover shows for the option.

Set `disabled` on an option to make it unavailable.

### Custom dropdown content

Both `inputDisplay` and `dropdownDisplay` accept React nodes. Use `dropdownDisplay` to show multi-line text or a description with each option in the popover.

<!-- eui-story id="forms-euisuperselect--dropdown-display" label="EuiSuperSelect dropdown display" height="320" -->

### Value

Control it with `valueOfSelected` and `onChange`.

### Placeholder

`placeholder` accepts a string or a node, so it can match your `inputDisplay`. It shows only when `valueOfSelected` is empty.

<!-- eui-story id="forms-euisuperselect--with-placeholder" label="EuiSuperSelect placeholder" height="320" -->

### States

It takes the same props as `EuiSelect`, such as `disabled`, `isLoading`, `isInvalid` and `compressed`. `fullWidth` fills the parent.

### Adding content

Use `prepend` and `append` to add text or elements before or after the select.

<!-- eui-story id="forms-euisuperselect--with-prepend-and-append" label="EuiSuperSelect prepend and append" height="320" -->

### Long text

To truncate long text, wrap `inputDisplay` in an element with the `eui-textTruncate eui-displayBlock` classes.

<!-- eui-story id="forms-euisuperselect--truncation" label="EuiSuperSelect truncation" height="320" -->

## Guidelines

:::{tip} Wrap your form controls in a form row
Use [`EuiFormRow`](/docs/components/form-row/) to associate the select with a label, help text and error text. `EuiFormRow` controls the `id` of its child to link it to the label and help text.
:::

When there is no visible label, set `aria-label`.

Follow the same [label and hint text guidelines](/docs/components/select/#labels) as for select.

## API

<!-- eui-api definitions="EuiSuperSelect:form/super_select/super_select" -->

## Related guidance

- [Component comparison](/docs/patterns/selection-controls/)
- [Select](/docs/components/select/)
- [Form row](/docs/components/form-row/)
