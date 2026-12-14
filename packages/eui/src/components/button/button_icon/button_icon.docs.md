---
title: Button icon
description: 'Compact actions whose icon is widely understood.'
docs_path: button-icon
---

# Button icon

`EuiButtonIcon` is for compact actions when space is limited and the icon is widely understood.

<!-- eui-story id="navigation-euibuttonicon--documentation" label="EuiButtonIcon" height="76" controls="color,display,isLoading,size" -->

## Types

Set `display` to match the other buttons: `empty` (default), `base` or `fill`. `fill` is the same as a filled [Button](/docs/components/button/).

Use [Button empty](/docs/components/button-empty/) when the action needs a text label.

## Usage

:::{accessibility}
`aria-label` is required. It gives the button its meaning for screen readers.
:::

If you add an `EuiToolTip` that repeats the label, set `disableScreenReaderOutput` on the tooltip.

### Toggle buttons

Use `isSelected` for a toggle button.

:::{accessibility}
Don't use `isSelected` or `aria-pressed` if the `aria-label` changes when toggled.
:::

## Guidelines

### Labels

Prefer a visible text label when an icon could be ambiguous.

### Meaning

Don't rely on color or position alone to communicate purpose.

### Styling

:::{warning}
Don't override button styles. Use the `color`, `display` and `size` props instead.
:::

## API

<!-- eui-api definitions="EuiButtonIcon:button/button_icon/button_icon" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button empty](/docs/components/button-empty/)
- [Tooltip](/docs/components/tooltip/)
