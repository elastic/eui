---
title: Field number
description: 'A numeric input. Wrap it in a form row to give it a label, help text and errors.'
docs_path: field-number
---

# Field number

`EuiFieldNumber` renders a basic `<input type="number">`. Use it to let users enter a number, especially when the exact value matters.

<!-- eui-story id="forms-euifieldnumber--documentation" label="EuiFieldNumber" height="68" controls="compressed,isInvalid,isLoading" -->

## Types

`EuiFieldNumber` renders a basic HTML `<input type="number">` element. For a value picked within a range, use [range](/docs/components/range/). For text, use [field text](/docs/components/field-text/).

## Usage

### Labels and help text

:::{tip} Wrap your form controls in a form row
Use [`EuiFormRow`](/docs/components/form-row/) to associate the field with a label, help text and error text. `EuiFormRow` controls the `id` of its wrapped child to link them.
:::

With no visible label, set `aria-label` on the field.

### Native validation

When you pass `min`, `max` or `step`, the field shows an invalid state if the user enters a number outside the min and max range, or a number that is not a multiple of `step`. Native error messages show as a browser tooltip on mouseover.

<!-- eui-story id="forms-euifieldnumber--documentation-validation" label="EuiFieldNumber validation" height="68" -->

### Validation

Use `isInvalid` for error styles. Use `isLoading` while validating.

### Attached content

Use `prepend` and `append` for text or elements attached to the input. Use `icon` for an icon inside it.

### Width and density

Use `fullWidth` to fill the container and `compressed` for dense layouts.

### Inside a delimited layout

`controlOnly` removes the layout wrapper and ignores `icon`, `prepend` and `append`.

## Guidelines

Labels, hint text and placeholder text follow the same rules as [field text](/docs/components/field-text/).

## API

<!-- eui-api definitions="EuiFieldNumber:form/field_number/field_number" -->

## Related guidance

- [Range](/docs/components/range/)
- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
