---
title: Switch
description: 'Let users turn a setting on or off.'
docs_path: switch
---

# Switch

`EuiSwitch` is a toggle for a setting that is on or off. Use it in place of `EuiCheckbox` when the label describes a true on/off state.

<!-- eui-story id="forms-euiswitch--documentation" label="EuiSwitch" height="48" controls="compressed,label" -->

## Usage

### State

Control it with `checked` and `onChange`.

### Labels

Always pass a `label`. It enlarges the clickable area and screen readers read it on focus. Hide the visible label with `showLabel={false}` when another element describes the switch, for example `EuiFormRow`. `label` must then be a string.

### Size

Use `compressed` for a smaller switch.

## Guidelines

### Label text

Keep the label static and action-oriented. Describe the setting, for example "Malware protection". Avoid starting with "If true" or "If enabled".

If the label starts with a verb ("Use A", "Show B"), add help text with more detail. Do not use only a verb, such as "Enable".

### Showing the state

Do not change the label to match the current state. If the label shows the state, such as "on" or "off", link it with `aria-describedby` to the id of the element that describes the switch.

### Lists

In a list of created items, use the past tense, for example a table column named "Enabled".

## API

<!-- eui-api definitions="EuiSwitch:form/switch/switch" -->

## Related guidance

- [Component comparison](/docs/patterns/selection-controls/)
- [Form row](/docs/components/form-row/)
