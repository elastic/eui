---
title: Checkbox
description: 'A single checkbox for on/off choices and for picking several options from a list.'
docs_path: checkbox
---

# Checkbox

`EuiCheckbox` renders an `<input type="checkbox">`. Use it to let users select several options from a small list.

<!-- eui-story id="forms-euicheckbox--documentation" label="EuiCheckbox" height="52" controls="disabled,label" -->

## Types

`EuiCheckbox` is one checkbox. Use it alone for a yes or no choice, or once per option in a small list. To generate a list from an array of options, use [checkbox group](/docs/components/checkbox-group/).

## Usage

### Controlled state

Control it with `checked` and `onChange`. Both are needed for a controlled checkbox.

### Labels

Pass a `label`. It enlarges the click area, and screen readers read it on focus.

### Parent and child checkboxes

Use `indeterminate` on a parent checkbox when only some of its children are checked.

### Read-only and disabled

Use `disabled` or `readOnly` when the value can't be changed.

## Guidelines

Use checkboxes for small lists. For longer lists, use a dropdown selection component.

To switch a setting on or off, use a switch.

## API

<!-- eui-api definitions="EuiCheckbox:form/checkbox/checkbox" -->

## Related guidance

- [Checkbox group](/docs/components/checkbox-group/)
- [Switch](/docs/components/switch/)
- [Selection component comparison](/docs/patterns/selection-controls/)
