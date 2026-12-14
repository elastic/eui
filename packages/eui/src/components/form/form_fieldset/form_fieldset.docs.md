---
title: Form fieldset
description: 'Groups related form controls under a shared legend.'
docs_path: form-fieldset
---

# Form fieldset

`EuiFormFieldset` wraps its children in a `<fieldset>` and can add a `<legend>` through the `legend` prop. Use it when per-control labels don't describe the group.

<!-- eui-story id="forms-euiform-euiformfieldset--documentation" label="EuiFormFieldset" height="100" -->

## Usage

### Legend

Pass `legend` as an object. `children` is the legend content.

Set `legend.display` to `hidden` to keep the legend for screen readers only. Set `legend.compressed` for a smaller legend.

### Common use

Most common for checkbox and radio groups. It also groups related inputs and selects under one label.

## API

<!-- eui-api definitions="EuiFormFieldset:form/form_fieldset/form_fieldset" -->

## Related guidance

- [Form label](/docs/components/form-label/)
