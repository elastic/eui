---
title: Form append
description: 'Content shown before or after a form control, such as a unit or an action.'
docs_path: form-append
---

# Form append

`EuiFormAppend` renders the content of the `append` prop of a form control. Use it for a metric like "px" or "ms", or for a small action. Most form controls accept `prepend` and `append`.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformappend--basic" label="EuiFormAppend" height="68" controls="compressed,label" -->

## Usage

### Content

Set `label`, `iconLeft` and `iconRight`. `children` is added after them, for example a badge. Set `compressed` to match a compressed control.

Simple string content is wrapped in `EuiFormPrepend` or `EuiFormAppend` automatically. Use the components directly to add icons, interactions or other content.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformappend--with-icons-and-badge" label="EuiFormAppend with icons and a badge" height="68" -->

### Interactive content

Set `element="button"` and `onClick` to render a button. Setting `onClick` alone also renders one.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformappend--as-button" label="EuiFormAppend as a button" height="68" -->

### Tooltips and popovers

Wrap the component in `EuiToolTip` or `EuiPopover` when you need one. The example below shows both on an `append`.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformappend--with-tooltip-and-popover" label="EuiFormAppend with tooltip and popover" height="124" -->


### Linking to a control

Non-interactive content becomes a `<label>` linked to the control when the control has an `id`. Pass `id` on `EuiFormControlLayout`, or on a form control that renders it internally, such as `EuiFieldText` or `EuiFieldNumber` (without `controlOnly`). Use `inputId` to link the content to a specific control.

With both `prepend` and `append`, set `inputId=""` on one to unlink it. Then only the other one is linked as a label.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformappend--unlinked-label" label="EuiFormAppend unlinked label" height="68" -->

### Custom label

To use content as the label of a control, set `id` on it and pass the same value as `aria-labelledby` to the control.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformappend--custom-label" label="EuiFormAppend custom label" height="68" -->

## Guidelines

### Using the props

Use the `prepend` and `append` props on form controls. They take a string or a single node.

### Interaction limit

:::{warning}
`prepend` and `append` only support single interactions. Wrap the component in `EuiPopover` or `EuiToolTip` when needed.
:::

### Accessibility

:::{accessibility}
HTML form elements, such as `<input>` or `<textarea>`, require a label. If you wrap the control in `EuiFormRow` with the `label` prop, the label is linked to the control automatically. For a standalone control, without `EuiFormRow`, you must ensure it has an accessible label.
:::

Without `id` on the control, non-interactive content renders as a `<span>`. Pass `aria-label` or `aria-labelledby` to the control to give it an accessible name.

## API

<!-- eui-api definitions="EuiFormAppend:form/form_control_layout/append_prepend/form_append_prepend" -->

## Related guidance

- [Form prepend](/docs/components/form-prepend/)
- [Field text](/docs/components/field-text/)
