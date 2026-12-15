---
title: Button empty
description: 'Low-prominence actions that should not compete with a primary or secondary action.'
docs_path: button-empty
---

# Button empty

`EuiButtonEmpty` is for complementary (tertiary) actions such as close, cancel, filter and refresh. These are useful but should not compete with a primary or secondary action, and they typically affect data presentation rather than modification.

It reduces a button's visual importance, supports the `xs` size and has a `flush` prop for alignment.

<!-- eui-story id="navigation-euibuttonempty--playground" label="EuiButtonEmpty" height="68" controls="color,isLoading,size" -->

## Usage

### Flush

Use `flush` to remove the horizontal padding, so the text lines up with the content around it. It sits flush to the `left`, `right` or `both` sides of its container. This gives stricter alignment, especially at container edges where empty buttons would otherwise create a ragged line.

The example below shows `flush="left"` under a panel title and `flush="right"` in a right-aligned panel.

<!-- eui-story id="navigation-euibuttonempty--flush" label="EuiButtonEmpty flush" height="165" -->

### Size

Empty buttons support `m` (default), `s` and `xs`. Stick with the default size unless necessary, and do not mix button sizes within a group or row. See [Size](/docs/components/button/#size) for when to use `s` and `xs`.

<!-- eui-story id="navigation-euibuttonempty--sizes" label="EuiButtonEmpty sizes" height="52" controls="size" -->

### Color and semantic

Empty buttons use the same colors as other buttons. See [Color and semantic](/docs/components/button/#color-and-semantic) for what each color means and when to use it.

### Loading

Set `isLoading` while the action runs. It swaps an existing icon for a spinner, or adds one, and disables the button. See [Loading](/docs/components/button/#loading).

<!-- eui-story id="navigation-euibuttonempty--loading" label="EuiButtonEmpty loading" height="68" controls="isLoading" -->

### Disabled and focusable

By default, `isDisabled` or `disabled` renders the native `disabled` attribute, which makes the button unfocusable. Use `hasAriaDisabled` only when the button must stay focusable. It is experimental, and it changes how CSS selectors (`[aria-disabled="true"]` instead of `:disabled`) and test matchers (`toBeEuiDisabled()` and similar) work. See [Disabled and focusable](/docs/components/button/#disabled-and-focusable) for the details and code.

<!-- eui-story id="navigation-euibuttonempty--disabled" label="EuiButtonEmpty disabled" height="68" controls="isDisabled,hasAriaDisabled" -->

## Guidelines

### Style

:::{warning} Do not override button styles
EUI provides properties to manage color, size, and state to cover various use cases, ensuring consistent interactions.
:::

### Toggle buttons

If only the visual appearance changes between on and off, use the `isSelected` prop. See [Toggle button](/docs/components/button/#toggle-button).

<!-- eui-story id="navigation-euibuttonempty--selected" label="EuiButtonEmpty selected" height="68" controls="isSelected" -->

:::{accessibility}
Do not add `aria-pressed` or `isSelected` if the readable text changes.
:::

### Priority

Buttons adjacent to a primary CTA should be tertiary, presented as empty buttons. Use a filled [Button](/docs/components/button/) for the highest-priority action. Do not use all three styles (filled, default and empty) in the same button group. The default pattern is a filled primary button paired with an empty, same-colored button, for example "Save" and "Cancel". See [Combining buttons](/docs/components/button/#combining-buttons).

### Labels

Labels and action order follow the [Button](/docs/components/button/#button-labels) guidelines. For example, "Cancel" is always an empty button and never red.

## API

<!-- eui-api definitions="EuiButtonEmpty:button/button_empty/button_empty" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
