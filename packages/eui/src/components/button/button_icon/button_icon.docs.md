---
title: Button icon
description: 'Compact actions whose icon is widely understood.'
docs_path: button-icon
---

# Button icon

`EuiButtonIcon` is an icon-only button, for compact actions when space is limited. Use it only for common, intuitive actions with icons that are immediately understood, such as a trash can for delete.

<!-- eui-story id="navigation-euibuttonicon--basic" label="EuiButtonIcon" height="76" controls="color,display,isLoading,size" -->

## Types

Use `display` and `size` to match standard buttons. The default is `empty` at size `xs`.

- `empty` (default) matches [Button empty](/docs/components/button-empty/).
- `base` is the same as a default [Button](/docs/components/button/).
- `fill` is the same as a filled [Button](/docs/components/button/).

The icon color is inherited from the button's `color`, so you don't need to set it separately.

Use [Button empty](/docs/components/button-empty/) when the action needs a text label.

## Usage

### Accessibility

:::{accessibility}
`aria-label` is required. It gives the button its meaning for screen readers.
:::

### Tooltips

Because the button has no visible text, wrap every `EuiButtonIcon` in an [`EuiToolTip`](/docs/components/tooltip/) so sighted users who don't rely on a screen reader can understand its purpose. The `@elastic/eui/tooltip-button-icon-wrap` ESLint rule warns when this is missing.

Don't use the native `title` prop for this. Browser-native tooltips are unstyled, have no delay control and are not consistently announced across screen readers and browsers.

When the tooltip `content` duplicates the button's accessible label (for example, it is the same as the `aria-label`), set `disableScreenReaderOutput` on the `EuiToolTip`. Otherwise screen readers announce the label twice ("Delete. Delete").

<!-- eui-story id="navigation-euibuttonicon--with-tooltip" label="EuiButtonIcon with tooltip" height="100" -->

```tsx
// Bad: no tooltip for sighted users
<EuiButtonIcon aria-label="Delete" iconType="trash" color="danger" />

// Bad: browser-native tooltip
<EuiButtonIcon title="Delete" aria-label="Delete" iconType="trash" color="danger" />

// Good
<EuiToolTip content="Delete" disableScreenReaderOutput>
  <EuiButtonIcon aria-label="Delete" iconType="trash" color="danger" />
</EuiToolTip>
```

### Toggle buttons

Use `isSelected` for a toggle button when only the visual appearance changes.

:::{accessibility}
Don't use `isSelected` or `aria-pressed` if the `aria-label` changes when toggled.
:::

If the `aria-label` changes with the state (for example "Play" and "Pause"), no additional accessibility concern exists. See [Toggle button](/docs/components/button/#toggle-button).

<!-- eui-story id="navigation-euibuttonicon--toggle" label="EuiButtonIcon toggle" height="60" -->

### Loading and disabled states

`isLoading` swaps the icon for a spinner and disables the button. Disabled buttons work as described in [Button](/docs/components/button/#disabled).

<!-- eui-story id="navigation-euibuttonicon--loading" label="EuiButtonIcon loading" height="60" controls="isLoading" -->

<!-- eui-story id="navigation-euibuttonicon--disabled" label="EuiButtonIcon disabled" height="60" controls="isDisabled" -->

## Guidelines

### When to use icon buttons

Use icon buttons for universal actions that are easy to understand, such as edit (`pencil`) and expand (`maximize`). Prefer a visible text label when an icon could be ambiguous.

Don't put an icon alone in a standard `EuiButton`. It looks awkward and takes too much space. Use `EuiButtonIcon` instead.

### Meaning

Don't rely on color or position alone to communicate purpose.

### Combining with other buttons

Avoid mixing default or empty text buttons with icon-only buttons in one row. Readability suffers when multiple colors and sizes are used. See [Combining buttons](/docs/components/button/#combining-buttons).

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
