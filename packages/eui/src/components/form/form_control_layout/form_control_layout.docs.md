---
title: Form control layout
description: 'A wrapper that styles a form control with icons, a clear button, a loading state, and prepend and append content.'
docs_path: form-control-layout
---

# Form control layout

`EuiFormControlLayout` is a building block. EUI form controls use it internally. Use it to make your own control match them.

<!-- eui-story id="forms-euiform-euiformcontrollayout--documentation" label="EuiFormControlLayout" height="68" controls="compressed,isInvalid,isLoading" -->

## Usage

### Wrapping a control

Wrap one control. Set `controlOnly` on the EUI field you wrap, so it does not add its own layout. With no visible label, set `aria-label` on the control.

Pass `isInvalid`, `isDisabled`, `readOnly` and `compressed` to the layout and to the wrapped control.

### Icons and actions

Use `icon` for an icon, `clear` for a clear button and `isLoading` for a loading spinner. Set `isDropdown` to add a down arrow. Pass an object to make it an interactive button.

### Prepend and append

Use `prepend` and `append` for text or elements attached to the control. Use `EuiFormPrepend` and `EuiFormAppend`.

### Two controls

To lay out two controls, use [Form control layout delimited](/docs/components/form-control-layout-delimited/).

## API

<!-- eui-api definitions="EuiFormControlLayout:form/form_control_layout/form_control_layout" -->

## Related guidance

- [Form control layout delimited](/docs/components/form-control-layout-delimited/)
- [Form control button](/docs/components/form-control-button/)
- [Prepend and append](/docs/components/form-append/)
