---
title: Form label
description: 'The label element used by form rows. Use it directly only for custom layouts.'
docs_path: form-label
---

# Form label

`EuiFormLabel` renders a form label. In most cases, use the `label` prop of `EuiFormRow` instead, which links the label to the control.

<!-- eui-story id="forms-euiform-euiformrow-subcomponents-euiformlabel--documentation" label="EuiFormLabel" height="45" controls="isDisabled,isInvalid" -->

## Usage

### Label type

Set `type` to `legend` when used inside a `fieldset`. The default is `label`.

### Control state

Use `isFocused`, `isInvalid` and `isDisabled` to match the control state.

## Guidelines

### Controls with their own label

Controls with their own label (`EuiSwitch`, `EuiButton`, `EuiLink`) don't need the `EuiFormRow` label. Pass `hasChildLabel={false}` to the wrapping `EuiFormRow`.

### Accessible names

If the name is shown without the `label` prop, link it to the control. Duplicate the text in `aria-label`, or pass the text `id` to `aria-labelledby`.

Some controls, such as `EuiSelectable`, need `aria-label` or `aria-labelledby` even inside a labelled `EuiFormRow`.

### Testing

Test with a screen reader.

## API

<!-- eui-api definitions="EuiFormLabel:form/form_label/form_label" -->

## Related guidance

- [Form fieldset](/docs/components/form-fieldset/)
