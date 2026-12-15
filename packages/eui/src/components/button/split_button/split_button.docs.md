---
title: Split button
description: 'A button group with one primary action and one or more related secondary actions.'
docs_path: split-button
---

# Split button

`EuiSplitButton` combines a primary and a secondary action into a visual button group. The main button performs the most common action. The secondary button may perform an additional action or open a popover with related secondary actions.

This pattern is ideal when you have one primary action that users perform frequently, along with one or several related alternatives.

<!-- eui-story id="navigation-euisplitbutton--basic" label="EuiSplitButton" height="68" controls="color,fill,isLoading,size" -->

## Types

`EuiSplitButton` is composed of two sub-components:

- `EuiSplitButton.ActionPrimary`: the main action button. It renders as a standard button with text. Set `isIconOnly` and pass an `iconType` to render it as an icon button.
- `EuiSplitButton.ActionSecondary`: the secondary action button. It is always rendered as an icon button.

## Usage

### Children

:::{note} `EuiSplitButton` only allows `EuiSplitButton.ActionPrimary` and `EuiSplitButton.ActionSecondary` as children
You may use wrappers that don't change the DOM structure (like `React.memo()` or `React.lazy()`) to wrap these components. Other component wrappers are not supported and will break styling.
:::

### Props

Both sub-components accept the same props as `EuiButton` and `EuiButtonIcon` respectively. The parent `EuiSplitButton` controls some props to ensure the expected visual output: `size`, `color` and `fill`.

You can also control `isDisabled` and `isLoading` for both actions combined, or for each action individually. The parent prop always overrides the sub-component prop when both are provided.

<!-- eui-story id="navigation-euisplitbutton--individual-action-state" label="EuiSplitButton action state" height="68" -->

### Tooltips and popovers

To apply a tooltip to either action, pass `tooltipProps`. It renders an `EuiToolTip` around the button.

For `EuiSplitButton.ActionSecondary` only, you can also pass `popoverProps` to render an `EuiPopover`.

<!-- eui-story id="navigation-euisplitbutton--tooltip-on-actions" label="EuiSplitButton tooltips" height="68" -->

### Single primary and secondary action

When there is only one primary and one secondary action, pass the `onClick` handler directly to each action. Each button performs its own action.

<!-- eui-story id="navigation-euisplitbutton--primary-and-secondary-actions" label="EuiSplitButton two actions" height="68" -->

### Multiple secondary actions

When there are multiple secondary actions, use `popoverProps` on `EuiSplitButton.ActionSecondary` to show your own subset of secondary actions in an `EuiPopover`. The example below opens a menu from the secondary action.

<!-- eui-story id="navigation-euisplitbutton--with-menu" label="EuiSplitButton popover nested" height="360" -->

## Guidelines

### Accessibility

:::{accessibility}
Using `<EuiSplitButton.ActionSecondary>` or `<EuiSplitButton.ActionPrimary isIconOnly>` requires `aria-label`, so the icon-only button has an accessible label for screen readers.
:::

## API

<!-- eui-api definitions="EuiSplitButton:button/split_button/split_button,EuiSplitButtonActionPrimary:button/split_button/split_button_actions,EuiSplitButtonActionSecondary:button/split_button/split_button_actions" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
- [Popover](/docs/components/popover/)
