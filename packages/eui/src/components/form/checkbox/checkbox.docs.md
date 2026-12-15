---
title: Checkbox
description: 'A single checkbox for on/off choices and for picking several options from a list.'
docs_path: checkbox
---

# Checkbox

`EuiCheckbox` renders an `<input type="checkbox">`. Use it to let users select several options from a small list.

<!-- eui-story id="forms-euicheckbox--basic" label="EuiCheckbox" height="52" controls="disabled,label,readOnly" -->

## Types

`EuiCheckbox` renders a basic HTML `<input type="checkbox">` element. Use checkboxes to let users select multiple options from a small list, or once on their own for a yes or no choice.

To generate a list of checkboxes from an array of options, use [checkbox group](/docs/components/checkbox-group/). To switch a setting on or off, use a [switch](/docs/components/switch/). For longer lists of options, consider a dropdown selection component. See the [selection component comparison](/docs/patterns/selection-controls/).

## Usage

### Checked state

Use the `checked` prop to set the checked and unchecked state. Control it with `checked` and `onChange`. Both are needed for a controlled checkbox.

### Indeterminate state

Use the `indeterminate` prop to set an indeterminate state. It is commonly used in hierarchical checkboxes, where a parent checkbox shows that only some of its descendants are checked.

<!-- eui-story id="forms-euicheckbox--indeterminate-parent" label="EuiCheckbox nested" height="100" -->

### Read-only and disabled

Use `disabled` or `readOnly` when the value can't be changed.

### Labels

Always pass a `label`. It gives a larger clickable area, and screen readers read it out when the user focuses the input.

For wording rules, see the label guidelines on [checkbox group](/docs/components/checkbox-group/).

## Guidelines

Use checkboxes for small lists of options. For longer lists, use a dropdown selection component.

To switch a setting on or off, use a switch.

## API

<!-- eui-api definitions="EuiCheckbox:form/checkbox/checkbox" -->

## Related guidance

- [Checkbox group](/docs/components/checkbox-group/)
- [Switch](/docs/components/switch/)
- [Selection component comparison](/docs/patterns/selection-controls/)
