---
title: Button
description: 'The main action control. Choose by how prominent the action is, and label and state it accessibly.'
docs_path: button
---

# Button

`EuiButton` is for primary and secondary actions. Pick it by how prominent the action is, not by looks. Use `fill` for the one highest-priority action in a region.

<!-- eui-story id="navigation-euibutton--documentation" label="EuiButton" height="68" controls="fill,color,size,isLoading" -->

## Types

`EuiButton` is the default button for primary and secondary actions. Its prominence comes from props: `fill` makes it solid, and `color` sets its meaning.

Use [button empty](/docs/components/button-empty/) for low-prominence actions and [button icon](/docs/components/button-icon/) when an icon alone is clear enough.

## Usage

### Choosing prominence

Use `fill` for the single most important action in a region, such as one per form, modal or section. In a left-to-right group, put it last. Use danger styling only for actions that can lose data.

### Loading and disabled states

While the action runs, set `isLoading`. The button keeps its width and blocks repeat submits.

:::{note} Natively disabled buttons are not focusable
By default, `isDisabled` or `disabled` renders the native `disabled` attribute, which makes the button unfocusable.
:::

Users can't discover why a disabled button is unavailable. Explain it in nearby text. If the button must stay focusable, use `hasAriaDisabled`.

:::{warning} `hasAriaDisabled` is a new, experimental prop
Its behavior may change based on feedback and testing.
:::

:::{important} CSS selector `:disabled` does not apply
With `hasAriaDisabled={true}`, CSS selectors that rely on `:disabled` will not apply. Use `[aria-disabled="true"]` instead.
:::

:::{important} Default `disabled` test matchers fail
With `hasAriaDisabled={true}`, test frameworks that rely on the native `disabled` attribute will fail. Adjust your assertions accordingly.
:::

The example below compares both.

<!-- eui-story id="navigation-euibutton--documentation-aria-disabled" label="EuiButton nested" height="68" -->

### Navigation

A button runs an action. To navigate, use `EuiLink`.

:::{note} React Router
For more specific information on how to integrate EUI buttons with react-router, see this [wiki page](https://github.com/elastic/eui/blob/main/wiki/consuming-eui/react-router.md#how-react-router-works).
:::

## Guidelines

### Style

:::{warning} Do not override button styles
EUI provides properties to manage color, size, and state to cover various use cases, ensuring consistent interactions.
:::

### Button labels

Start with a specific verb: "Save changes", "Delete connector". Keep it short and don't repeat an adjacent heading or icon.

### Toggle buttons

If only the visual appearance changes between on and off, use the `isSelected` prop.

:::{accessibility}
Do not add `aria-pressed` or `isSelected` if the readable text changes.
:::

## API

<!-- eui-api definitions="EuiButton:button/button" -->

## Related guidance

- [Button empty](/docs/components/button-empty/)
- [Button icon](/docs/components/button-icon/)
- [Link](/docs/components/link/)
- [Save buttons](/docs/patterns/save-buttons/)
