---
title: Button empty
description: 'Low-prominence actions that should not compete with a primary or secondary action.'
docs_path: button-empty
---

# Button empty

`EuiButtonEmpty` is for actions that are useful but should not compete with a primary or secondary action, such as cancel, dismiss, refresh and toolbar actions.

<!-- eui-story id="navigation-euibuttonempty--documentation" label="EuiButtonEmpty" height="68" controls="color,isLoading,size" -->

## Usage

### Loading and disabled states

Set `isLoading` while the action runs.

:::{note} Natively disabled buttons are not focusable
By default, `isDisabled` or `disabled` renders the native `disabled` attribute, which makes the button unfocusable.
:::

Use `hasAriaDisabled` only when the button must stay focusable.

:::{warning} `hasAriaDisabled` is a new, experimental prop
Its behavior may change based on feedback and testing.
:::

:::{important} CSS selector `:disabled` does not apply
With `hasAriaDisabled={true}`, CSS selectors that rely on `:disabled` will not apply. Use `[aria-disabled="true"]` instead.
:::

:::{important} Default `disabled` test matchers fail
With `hasAriaDisabled={true}`, test frameworks that rely on the native `disabled` attribute will fail. Adjust your assertions accordingly.
:::

## Guidelines

### Style

:::{warning} Do not override button styles
EUI provides properties to manage color, size, and state to cover various use cases, ensuring consistent interactions.
:::

### Toggle buttons

If only the visual appearance changes between on and off, use the `isSelected` prop.

:::{accessibility}
Do not add `aria-pressed` or `isSelected` if the readable text changes.
:::

### Priority

Use a filled [Button](/docs/components/button/) for the highest-priority action.

### Labels

Labels and action order follow the [Button](/docs/components/button/) guidelines.

## API

<!-- eui-api definitions="EuiButtonEmpty:button/button_empty/button_empty" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
