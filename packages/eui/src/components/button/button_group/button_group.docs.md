---
title: Button group
description: 'Group related buttons, with optional single or multi selection.'
docs_path: button-group
---

# Button group

`EuiButtonGroup` groups related buttons in a row. Use it for related actions or for radio-like and checkbox-like toggles.

<!-- eui-story id="navigation-euibuttongroup--documentation" label="EuiButtonGroup" height="60" controls="gutterSize,isFullWidth" -->

## Types

`EuiButtonGroup` has two APIs. The children API takes `EuiButton`, `EuiButtonEmpty` or `EuiButtonIcon` as `children`. It also supports `EuiToolTip`, `EuiPopover` and `EuiCopy` wrappers. The options API takes an `options` array for radio or checkbox semantics. It is deprecated, so prefer the children API.

The children API has three `variant` values:

- `default`: buttons with a gap between them. Set the gap with `gutterSize`.
- `segmented`: one connected row. Add `showDividers` for separators. Use `layout="vertical"` only with `EuiButtonIcon`.
- `selection`: toggle buttons. Every child needs a unique `id`.

## Usage

Pass `legend` on both APIs.

### Shared props

`buttonSize`, `isDisabled` and `hasAriaDisabled` are passed to all children.

### Selection

For `single` selection, use `idSelected`. For `multi` selection, use `idToSelectedMap`. Both fire `onChange` with the button `id`.

Set `type` to `single` (default) or `multi` on the options API.

`display` styles selection groups: `regular` (default), `highlighted` or `inverse`.

### Layout

Use `wrap={false}` on a `segmented` group to stop it from wrapping.

### Icon-only options

Use `isIconOnly` for icon-only options.

### Option tooltips

Set `toolTipContent` and `toolTipProps` on an option. Without them, the browser shows the `label` as a title.

To show tooltips on disabled buttons, add `hasAriaDisabled`.

## Guidelines

### Segmented children

`segmented` accepts only `EuiButton` or `EuiButtonIcon`, not `EuiButtonEmpty`. All `segmented` children must be the same type: all `EuiButton` or all `EuiButtonIcon`.

### Gutter size

`gutterSize` works only with the children API and `variant="default"`.

### Compressed forms

In compressed forms, use `buttonSize="compressed"` and `isFullWidth`, unless the group is icon only.

## API

<!-- eui-api definitions="EuiButtonGroup:button/button_group/button_group,EuiButtonGroupChildren:button/button_group/button_group" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
- [Button empty](/docs/components/button-empty/)
- [Tooltip](/docs/components/tooltip/)
