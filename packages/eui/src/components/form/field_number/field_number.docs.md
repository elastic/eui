---
title: Field number
description: 'A numeric input. Wrap it in a form row to give it a label, help text and errors.'
docs_path: field-number
---

# Field number

`EuiFieldNumber` renders a basic `<input type="number">`. Use it to let users enter a number, especially when the exact value matters.

<!-- eui-story id="forms-euifieldnumber--documentation" label="EuiFieldNumber" height="68" controls="compressed,isInvalid,isLoading" -->

## Types

For a value picked within a range, use [range](/docs/components/range/). For text, use [field text](/docs/components/field-text/).

## Usage

### Labels and help text

Wrap it in `EuiFormRow` for a label, help text and error text. `EuiFormRow` sets the `id` of its child. With no visible label, set `aria-label`.

### Range and steps

With `min`, `max` or `step`, the field shows an invalid state for a number outside the range or not a multiple of `step`. The browser shows the native message as a tooltip on hover.

<!-- eui-story id="forms-euifieldnumber--documentation-validation" label="EuiFieldNumber validation" height="68" -->

### Validation

Use `isInvalid` for error styles. Use `isLoading` while validating.

### Attached content

Use `prepend` and `append` for text or elements attached to the input. Use `icon` for an icon inside it.

### Width and density

Use `fullWidth` to fill the container and `compressed` for dense layouts.

`controlOnly` removes the layout wrapper and ignores `icon`, `prepend` and `append`.

## API

<!-- eui-api definitions="EuiFieldNumber:form/field_number/field_number" -->

## Related guidance

- [Range](/docs/components/range/)
- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
