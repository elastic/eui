---
title: Form control layout delimited
description: 'A form control layout for two controls with a delimiter between them.'
docs_path: form-control-layout-delimited
---

# Form control layout delimited

:::{note} Building block only
`EuiFormControlLayoutDelimited` is generally used internally to consistently style form controls.
:::

`EuiFormControlLayoutDelimited` lays out two form controls with a text or icon between them, such as a range.

<!-- eui-story id="forms-euiform-euiformcontrollayoutdelimited--documentation" label="EuiFormControlLayoutDelimited" height="68" controls="compressed,delimiter,isInvalid" -->

## Usage

### Props

It takes the same props as [`EuiFormControlLayout`](/docs/components/form-control-layout/), except `children`. It requires both a single `startControl` and a single `endControl`. Set `controlOnly` on each control, for example `EuiFieldNumber`.

### Delimiter

Change the center content with `delimiter`. It takes a string, which is wrapped in subdued text, or a single node, such as an `EuiIcon`. Give an icon an `aria-label`.

### Icons, actions and attached content

Use `icon`, `clear`, `isLoading`, `prepend` and `append` like on `EuiFormControlLayout`. The example below shows a few of them with different delimiters, and the read only and disabled states.

<!-- eui-story id="forms-euiform-euiformcontrollayoutdelimited--documentation-states" label="EuiFormControlLayoutDelimited states" height="368" -->

### States and labels

Pass `isInvalid`, `isDisabled`, `readOnly` and `compressed` to the layout and to both controls.

With no visible label, set `aria-label` on each control.

## API

<!-- eui-api definitions="EuiFormControlLayoutDelimited:form/form_control_layout/form_control_layout_delimited" -->

## Related guidance

- [Form control layout](/docs/components/form-control-layout/)
- [Prepend and append](/docs/components/form-append/)
