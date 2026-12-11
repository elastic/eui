---
title: Checkbox
description: 'A single checkbox for on/off choices and for picking several options from a list.'
docs_path: checkbox
---

# Checkbox

`EuiCheckbox` renders an `<input type="checkbox">`. Use it to let users select several options from a small list.

<!-- eui-story id="forms-euicheckbox--documentation" label="EuiCheckbox" height="52" -->

## Usage

- Control it with `checked` and `onChange`. Both are needed for a controlled checkbox.
- Pass a `label`. It enlarges the click area and screen readers read it on focus.
- Use `indeterminate` for a parent checkbox when only some of its children are checked.
- Use `disabled` or `readOnly` when the value can't be changed.
- To generate a list of checkboxes from data, use `EuiCheckboxGroup`.

## Guidelines

- Use checkboxes for small lists. For longer lists, use a dropdown selection component.
- To switch a setting on or off, use a switch.

## API

<!-- eui-api definitions="EuiCheckbox:form/checkbox/checkbox" -->

## Related guidance

- [Checkbox group](/docs/components/checkbox-group/)
- [Switch](/docs/components/switch/)
- [Selection component comparison](/docs/components/forms/selection/overview/)
