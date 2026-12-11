---
title: Form prepend
description: 'Content shown before or after a form control, such as a unit or an action.'
docs_path: form-prepend
---

# Form prepend

`EuiFormPrepend` renders the content of the `prepend` prop of a form control. Use it for a metric like "px" or "ms", or for a small action.

<!-- eui-story id="forms-euiform-euiformcontrollayout-subcomponents-euiformprepend--documentation" label="EuiFormPrepend" height="68" -->

## Usage

- Set `label`, `iconLeft` and `iconRight`. `children` is added after them.
- Set `element="button"` and `onClick` to make it interactive.
- Set `compressed` to match a compressed control.
- Non-interactive content becomes a `<label>` linked to the control when the control has an `id`. Use `inputId` to link to a specific control.
- With both `prepend` and `append`, set `inputId=""` on one to unlink it.

## Guidelines

- Use `prepend` and `append` props on form controls. They take a string or a single node.
- Strings are wrapped in `EuiFormPrepend` or `EuiFormAppend` automatically.
- Wrap the component in `EuiPopover` or `EuiToolTip` when needed.
- Only one interaction per `prepend` or `append` is supported.
- Without `id` on the control, non-interactive content renders as a `<span>`. Pass `aria-label` or `aria-labelledby` to the control.

## API

<!-- eui-api definitions="EuiFormPrepend:form/form_control_layout/append_prepend/form_append_prepend" -->

## Related guidance

- [Form append](/docs/components/form-append/)
- [Field text](/docs/components/field-text/)
