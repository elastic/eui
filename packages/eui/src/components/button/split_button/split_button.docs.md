---
title: Split button
description: 'A button group with one primary action and one or more related secondary actions.'
docs_path: split-button
---

# Split button

`EuiSplitButton` combines a primary and a secondary action. Use it when users often do one action and sometimes need a related alternative.

<!-- eui-story id="navigation-euisplitbutton--documentation" label="EuiSplitButton" height="68" controls="color,fill,isLoading,size" -->

## Usage

### Children

:::{note}
`EuiSplitButton` only allows `EuiSplitButton.ActionPrimary` and `EuiSplitButton.ActionSecondary` as children. Wrappers that keep the DOM structure (`React.memo()`, `React.lazy()`) are fine. Other wrappers break styling.
:::

`ActionPrimary` renders a text button. Set `isIconOnly` and `iconType` for an icon button. `ActionSecondary` is always an icon button.

### Props

Actions take the props of `EuiButton` and `EuiButtonIcon`. The parent controls `size`, `color` and `fill`, and overrides the action props.

`isDisabled` and `isLoading` work on the parent for both actions, or on each action.

### Actions

With one primary and one secondary action, pass `onClick` to each.

With several secondary actions, pass `popoverProps` to `ActionSecondary` to show them in an `EuiPopover`. The example below opens a menu from the secondary action.

<!-- eui-story id="navigation-euisplitbutton--documentation-popover" label="EuiSplitButton popover nested" height="360" -->

Pass `tooltipProps` to either action to wrap it in an `EuiToolTip`.

## Guidelines

### Accessibility

:::{accessibility}
`ActionSecondary` always needs an `aria-label`, since it is an icon button. `ActionPrimary` needs one when `isIconOnly` is set.
:::

## API

<!-- eui-api definitions="EuiSplitButton:button/split_button/split_button,EuiSplitButtonActionPrimary:button/split_button/split_button_actions,EuiSplitButtonActionSecondary:button/split_button/split_button_actions" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
- [Popover](/docs/components/popover/)
