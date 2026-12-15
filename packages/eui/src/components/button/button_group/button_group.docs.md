---
title: Button group
description: 'Group related buttons, with optional single or multi selection.'
docs_path: button-group
---

# Button group

`EuiButtonGroup` groups related buttons together. Use it for related actions or for radio-like and checkbox-like toggles.

<!-- eui-story id="navigation-euibuttongroup--with-children" label="EuiButtonGroup" height="60" controls="gutterSize,isFullWidth" -->

## Types

`EuiButtonGroup` has two APIs.

- **Children API**: pass `EuiButton`, `EuiButtonEmpty` or `EuiButtonIcon` directly as `children`. It supports several `variant` values for different visual layouts.
- **Options API**: pass an `options` array when buttons need radio or checkbox semantics (`type="single"` or `"multi"`). It is deprecated, so prefer the children API.

The children API has three `variant` values:

- `default`: buttons with a gap between them. Set the gap with `gutterSize`.
- `segmented`: one connected row. Add `showDividers` for separators. Use `layout="vertical"` only with `EuiButtonIcon`.
- `selection`: toggle buttons. Every child needs a unique `id`.

## Usage

### Children API

The children API arranges buttons in a row and passes certain props (`buttonSize`, `isDisabled` and `hasAriaDisabled`) to all children to ensure a cohesive output.

Pass any combination of `EuiButton`, `EuiButtonEmpty` and `EuiButtonIcon` as `children`. A selection of composable wrappers around those buttons is also supported: `EuiToolTip`, `EuiPopover` and `EuiCopy`.

### Gutter size

:::{note}
The `gutterSize` prop is only available for the children API when used with `variant="default"`.
:::

Control the gap between children with `gutterSize`. The default is `s`. Use `none` to remove the gap entirely.

### Segmented

Use `variant="segmented"` for a visually unified row where all buttons are treated as one connected control. The buttons sit flush against each other with no gap, so the group renders as one element.

Unlike the default variant, segmented groups have two constraints:

- Only `EuiButton` or `EuiButtonIcon` are accepted. `EuiButtonEmpty` is not supported.
- All children must be the same button type: either all `EuiButton` or all `EuiButtonIcon`, not a mix of both.

Add `showDividers` to render a separator line between buttons.

By default the segmented group wraps depending on the available space. Use `wrap={false}` to prevent wrapping.

The example below shows a segmented group with dividers, and a vertical one.

<!-- eui-story id="navigation-euibuttongroup--segmented-with-dividers" label="EuiButtonGroup segmented" height="89" -->

#### Vertical layout

Use `layout="vertical"` to stack buttons in a column instead of a row. Use this layout only with `EuiButtonIcon` children.

### Selection

Use `variant="selection"` to give buttons toggle behavior. Clicks fire `onChange` with the button's `id`, and the selected state is reflected with `aria-pressed` on each button.

Every child button must have a unique `id` so the group can track and communicate selection state.

- **Single selection** (`type="single"`, the default): at most one button is selected at a time. Pass the selected button's `id` as `idSelected`.
- **Multi selection** (`type="multi"`): any number of buttons can be selected at once. Pass a map of `id` to boolean as `idToSelectedMap`.

The example below uses single selection with `variant="selection"`.

<!-- eui-story id="navigation-euibuttongroup--selection-variant" label="EuiButtonGroup nested" height="60" -->

Use `display` to change the visual style of a selection group:

- `regular` (default): a subdued toggle state on a light background.
- `highlighted`: a prominent toggle state on a light background. Use it when you have more than one segmented control and want to highlight one over the others.
- `inverse`: a light toggle state on a subdued, tinted background.

### Options API

Use the `options` array when buttons need radio or checkbox semantics. Set `type="single"` (default) for radio-like single selection, or `type="multi"` for multi-selection.

<!-- eui-story id="navigation-euibuttongroup--options" label="EuiButtonGroup options" height="60" -->

:::{accessibility}
For groups to be read as groups with a title, the `legend` prop is required. It is for accessibility only, so it is visibly hidden.
:::

### Icon only button group

Use `isIconOnly` when displaying a group of icon-only options.

<!-- eui-story id="navigation-euibuttongroup--options-icon-only" label="EuiButtonGroup icon only" height="60" -->

### Button group tooltips

By default, a button in the group shows the browser's tooltip with its `label` text. Customize it, or unset it with an empty string, using `title` in the option.

To show an `EuiToolTip` around a button instead, set `toolTipContent` on the option. Use `toolTipProps` to customize the tooltip placement, title and any other prop that [EuiToolTip](/docs/components/tooltip/) accepts.

<!-- eui-story id="navigation-euibuttongroup--options-with-tooltips" label="EuiButtonGroup tooltips" height="100" -->

:::{note} Beta feature: Showing tooltips on disabled **EuiButtonGroup**
If you need disabled buttons to show tooltips, add the `hasAriaDisabled` prop to switch from native to custom disabled behavior, which preserves focusability. Read more about [custom disabled behavior](/docs/components/button/#disabled-and-focusable).
:::

## Guidelines

### Accessibility

:::{accessibility} Accessibility recommendation
The `legend` prop is required on both APIs. In the children API, it is rendered as an `aria-label` on the group wrapper (`role="group"`). In the options API, it is visibly hidden inside a `<fieldset>`.
:::

### Button group in forms

This is a pattern for button groups inside compressed forms. Match the form elements by setting `buttonSize="compressed"`. Compressed groups should always be `isFullWidth`, so they line up in their small container, unless they are icon only.

The example below shows an options API group in a compressed form. For a more detailed example, see the "Complex example" on the [compressed forms](/docs/patterns/compressed-forms/) page.

<!-- eui-story id="navigation-euibuttongroup--compressed" label="EuiButtonGroup compressed" height="60" -->

## API

<!-- eui-api definitions="EuiButtonGroup:button/button_group/button_group,EuiButtonGroupChildren:button/button_group/button_group" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
- [Button empty](/docs/components/button-empty/)
- [Tooltip](/docs/components/tooltip/)
