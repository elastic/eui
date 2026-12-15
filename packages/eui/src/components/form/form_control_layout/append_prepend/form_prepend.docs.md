---
title: Form prepend
description: 'Content shown before or after a form control, such as a unit or an action.'
docs_path: form-prepend
---

# Form prepend

`EuiFormPrepend` renders the content of the `prepend` prop of a form control. Use it for a metric like "px" or "ms", or for a small action. Most form controls accept `prepend` and `append`.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformprepend--basic" label="EuiFormPrepend" height="68" controls="compressed,label" -->

## Usage

### Content

Set `label`, `iconLeft` and `iconRight`. `children` is added after them. Set `compressed` to match a compressed control. Simple string content is wrapped in `EuiFormPrepend` automatically.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformprepend--with-icons-and-badge" label="EuiFormPrepend with icons and a badge" height="68" -->

### Interactive content

Set `element="button"` and `onClick` to render a button. Setting `onClick` alone also renders one. To add a tooltip or popover, wrap it in `EuiToolTip` or `EuiPopover`.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformprepend--as-button" label="EuiFormPrepend as a button" height="68" -->

### Linking to a control

Non-interactive content becomes a `<label>` linked to the control when the control has an `id`. Use `inputId` to link it to a specific control. With both `prepend` and `append`, set `inputId=""` on one to unlink it.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformprepend--unlinked-label" label="EuiFormPrepend unlinked label" height="68" -->

## Guidelines

Tooltips and popovers, the interaction limit, linking labels and accessibility work the same as for `append`. See [form append](/docs/components/form-append/).

## API

<!-- eui-api definitions="EuiFormPrepend:form/form_control_layout/append_prepend/form_append_prepend" -->

## Related guidance

- [Form append](/docs/components/form-append/)
- [Field text](/docs/components/field-text/)
