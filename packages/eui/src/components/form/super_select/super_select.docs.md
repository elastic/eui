---
title: Super select
description: 'Let users choose one option from a popover list with custom input and option displays.'
docs_path: super-select
---

# Super select

`EuiSuperSelect` is an alternative to `EuiSelect` that lets you customize how the input and the options look. It renders a select-style button that opens a popover with selectable items.

<!-- eui-story id="forms-euisuperselect--documentation" label="EuiSuperSelect" height="320" controls="compressed,fullWidth,isInvalid,isLoading" -->

## Usage

### Options

Pass `options`. Each option needs a unique `value` and an `inputDisplay`, which is what the input shows when selected. `dropdownDisplay` is optional. Use it to show multi-line text or a description in the popover. Both displays accept React nodes.

<!-- eui-story id="forms-euisuperselect--documentation-dropdown-display" label="EuiSuperSelect dropdown display" height="320" -->

### Value

Control it with `valueOfSelected` and `onChange`. `placeholder` accepts a string or a node. It shows only when `valueOfSelected` is empty.

### States and layout

It takes the same state props as `EuiSelect`, such as `disabled`, `isLoading`, `isInvalid`, `compressed` and `fullWidth`. An option can also be `disabled`. Use `prepend` and `append` to add text or elements before or after the select.

### Long text

To truncate long text, wrap `inputDisplay` in an element with the `eui-textTruncate eui-displayBlock` classes.

<!-- eui-story id="forms-euisuperselect--documentation-truncation" label="EuiSuperSelect truncation" height="320" -->

## Guidelines

Wrap the select in `EuiFormRow` to add a label, help text and error text.

When there is no visible label, set `aria-label`.

## API

<!-- eui-api definitions="EuiSuperSelect:form/super_select/super_select" -->

## Related guidance

- [Component comparison](/docs/patterns/selection-controls/)
- [Select](/docs/components/select/)
- [Form row](/docs/components/form-row/)
