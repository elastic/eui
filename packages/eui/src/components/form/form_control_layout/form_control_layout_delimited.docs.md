---
title: Form control layout delimited
description: 'A form control layout for two controls with a delimiter between them.'
docs_path: form-control-layout-delimited
---

# Form control layout delimited

`EuiFormControlLayoutDelimited` lays out two form controls with a text or icon between them, such as a range. It is a building block.

<!-- eui-story id="forms-euiform-euiformcontrollayoutdelimited--documentation" label="EuiFormControlLayoutDelimited" height="68" controls="compressed,delimiter,isInvalid" -->

## Usage

### Props

It takes the same props as `EuiFormControlLayout`, except `children`. Pass one `startControl` and one `endControl`. Set `controlOnly` on each.

### Delimiter

Change the center content with `delimiter`. It takes a string or a node, such as an `EuiIcon`.

### States and labels

Pass `isInvalid`, `isDisabled`, `readOnly` and `compressed` to the layout and to both controls.

With no visible label, set `aria-label` on each control.

## API

<!-- eui-api definitions="EuiFormControlLayoutDelimited:form/form_control_layout/form_control_layout_delimited" -->

## Related guidance

- [Form control layout](/docs/components/form-control-layout/)
- [Prepend and append](/docs/components/form-append/)
