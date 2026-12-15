---
title: Switch
description: 'Let users turn a setting on or off.'
docs_path: switch
---

# Switch

`EuiSwitch` is a toggle for a setting that is on or off. Use it in place of `EuiCheckbox` when the label describes a true on/off state.

<!-- eui-story id="forms-euiswitch--basic" label="EuiSwitch" height="48" controls="compressed,label" -->

## Usage

### State

Control it with `checked` and `onChange`.

### Size

Use `compressed` for a smaller switch.

<!-- eui-story id="forms-euiswitch--compressed" label="EuiSwitch compressed" height="45" controls="compressed" -->

### Labels

Always pass a `label`. It gives a larger clickable area and screen readers read it when the switch has focus.

### Hidden label

When the switch is described another way, for example by an `EuiFormRow` label, hide the visible label with `showLabel={false}`. `label` must then be a string. It is still used as the accessible name.

<!-- eui-story id="forms-euiswitch--hidden-label" label="EuiSwitch hidden label" height="45" -->

### Showing the state in the label

You can also use the label to describe the state, for example "on" and "off", next to a form row label that names the setting.

:::{accessibility} Accessibility requirement
When providing the state as the label, you'll need to provide an `aria-describedby` with the label's `id` to associate it with the switch.
:::

<!-- eui-story id="forms-euiswitch--state-label" label="EuiSwitch state label" height="45" -->

## Guidelines

### Labels

The label should be static, action-oriented and describe the feature. Describe the setting, for example "Malware protection". Avoid verbs that are less conversational, such as "enable", unless they are your only option.

Do not start with statements such as "If true" or "If enabled".

<!-- eui-do id="forms-euiswitch--static-noun-label" text="Use a static noun describing the setting to turn on or off." height="48" -->
<!-- eui-dont id="forms-euiswitch--if-enabled-label" text="Start with statements such as If true or If enabled." height="48" -->

If the label starts with a verb ("Use A", "Show B"), add help text with more detail, for example with `EuiFormRow` and its `helpText`. Do not use only a verb, such as "Enable". Generic verbs alone make options unclear.

<!-- eui-do id="forms-euiswitch--verb-label-with-help-text" text="If relevant, start with a verb (Use A, Show B) and add help text to provide more info." height="68" -->
<!-- eui-dont id="forms-euiswitch--verb-only-label" text="Use only a verb. Generic verbs alone make options unclear." height="48" -->

### Past tense

Use past tense only when labelling a list of previously created items, like in a table header. For example, a column of switches named "Enabled".

Do not change the label to represent the current state of the switch, for example "Log enabled".

<!-- eui-do id="forms-euiswitch--past-tense-in-table" text="In a list of already created items, use the past tense." height="142" -->
<!-- eui-dont id="forms-euiswitch--state-in-label" text="Change the label to represent the current state of the switch." height="48" -->

## API

<!-- eui-api definitions="EuiSwitch:form/switch/switch" -->

## Related guidance

- [Component comparison](/docs/patterns/selection-controls/)
- [Form row](/docs/components/form-row/)
