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

Set `type` to `legend` when used inside a `fieldset`. The default is `label`. `span` renders the label styles on a `span` element.

### Control state

Use `isFocused`, `isInvalid` and `isDisabled` to match the control state.

## Guidelines

### Accessible names

The best way to give a form control an [accessible name](https://www.tpgi.com/what-is-an-accessible-name/) is the `label` prop of `EuiFormRow`. Some controls need extra care, as the next sections show.

### Controls with their own label

Controls that come with their own label, such as `EuiSwitch`, `EuiButton` and `EuiLink`, don't need the label of `EuiFormRow`. Pass `hasChildLabel={false}` to the wrapping `EuiFormRow`.

With `hasChildLabel={false}`, a screen reader reads the name of the switch below as "Dark mode". Without it, the name is "Settings".

<!-- eui-story id="forms-euiform-euiformrow-subcomponents-euiformlabel--documentation-child-label" label="Control with its own label" height="68" -->

### Implicit titles for the first form control

Sometimes the name of a control is shown some other way than through a visible `label`. A common case is the title of an `EuiDescribedFormGroup`, because the title and the label are usually the same. The control must still be associated with that text. Either:

- duplicate the text and pass it as the `aria-label` of the form control, or
- pass the `id` of the text to the `aria-labelledby` of the form control.

The first control below uses `aria-labelledby` with the `id` of the group title. The file picker uses `aria-label` with the title text.

<!-- eui-story id="forms-euiform-euiformrow-subcomponents-euiformlabel--documentation-implicit-title" label="Implicit title" height="292" -->

### More complicated form labels

Some controls need custom work. `EuiFormRow` can't reach an `EuiSelectable` with its label, for example. Give the `EuiSelectable` an `aria-label` or `aria-labelledby` so screen readers can use it too.

Refer to the documentation of the individual component, and test with a screen reader.

## API

<!-- eui-api definitions="EuiFormLabel:form/form_label/form_label" -->

## Related guidance

- [Form fieldset](/docs/components/form-fieldset/)
- [Form row](/docs/components/form-row/)
