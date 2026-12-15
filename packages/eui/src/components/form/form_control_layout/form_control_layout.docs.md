---
title: Form control layout
description: 'A wrapper that styles a form control with icons, a clear button, a loading state, and prepend and append content.'
docs_path: form-control-layout
---

# Form control layout

:::{note} Building block only
`EuiFormControlLayout` is generally used internally to consistently style form controls. It is published so you can create your own form control that matches those of EUI.
:::

`EuiFormControlLayout` wraps a form control and adds icons, a clear button, a loading state, and `prepend` and `append` content.

<!-- eui-story id="forms-euiform-euiformcontrollayout--icon-shape" label="EuiFormControlLayout" height="68" controls="isLoading" -->

## Usage

### Wrapping a control

Wrap one control. The examples on this page use `EuiFieldText` with `controlOnly` as the wrapped control. `controlOnly` stops the EUI field from adding its own layout. With no visible label, set `aria-label` on the control.

Pass `isInvalid`, `isDisabled`, `readOnly` and `compressed` to the layout and to the wrapped control.

### Icons and actions

Use `icon` for an icon. Pass an object with `type`, and optionally `color` and `side` (`left` or `right`), to change its color and position. Use `clear` for a clear button and `isLoading` for a loading spinner. They can be combined.

Set `isDropdown` to add a down arrow. Pass an object with an `onClick` to make it an interactive button.

The example below shows the combinations: an icon, loading, clear, invalid, a colored icon with a dropdown, and attached content.

<!-- eui-story id="forms-euiform-euiformcontrollayout--states" label="EuiFormControlLayout states" height="516" -->

### Prepend and append

Use `prepend` and `append` for text or elements attached to the control. Use `EuiFormPrepend` and `EuiFormAppend` for interactive content or icons. Strings are wrapped for you. Set `inputId` on the layout, or on the prepend, to link the content as the label of the control. See [form append](/docs/components/form-append/).

<!-- eui-story id="forms-euiform-euiformcontrollayout--with-prepend-and-append" label="EuiFormControlLayout prepend and append" height="68" -->

### Two controls

To lay out two controls, use [form control layout delimited](/docs/components/form-control-layout-delimited/).

### Buttons that look like inputs

To trigger a popover or an action from a control, use [form control button](/docs/components/form-control-button/) inside the layout.

## API

<!-- eui-api definitions="EuiFormControlLayout:form/form_control_layout/form_control_layout" -->

## Related guidance

- [Form control layout delimited](/docs/components/form-control-layout-delimited/)
- [Form control button](/docs/components/form-control-button/)
- [Prepend and append](/docs/components/form-append/)
