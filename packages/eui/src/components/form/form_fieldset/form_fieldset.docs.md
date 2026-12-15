---
title: Form fieldset
description: 'Groups related form controls under a shared legend.'
docs_path: form-fieldset
---

# Form fieldset

`EuiFormFieldset` wraps its children in a `<fieldset>` and can add a `<legend>` through the `legend` prop. Use it when per-control labels don't describe the group.

<!-- eui-story id="forms-euiform-euiformfieldset--playground" label="EuiFormFieldset" height="100" -->

## Usage

### Fieldset and legend

Use `EuiFormFieldset` for groups of related controls when the label of each control is not enough and the group needs its own description. The legend gives the group an [accessible name](https://www.w3.org/WAI/WCAG21/Techniques/html/H71).

### Legend

Pass `legend` as an object. `children` is the legend content.

Set `legend.display` to `hidden` to keep the legend for screen readers only. Set `legend.compressed` for a smaller legend.

<!-- eui-story id="forms-euiform-euiformfieldset--with-compressed-legend" label="EuiFormFieldset compressed legend" height="96" -->

<!-- eui-story id="forms-euiform-euiformfieldset--with-hidden-legend" label="EuiFormFieldset hidden legend" height="76" -->

### Common use

It is most common for [checkboxes](/docs/components/checkbox-group/) and [radios](/docs/components/radio-group/), which have their own `legend` prop. It also groups related inputs and selects under one shared label.

## API

<!-- eui-api definitions="EuiFormFieldset:form/form_fieldset/form_fieldset" -->

## Related guidance

- [Form label](/docs/components/form-label/)
