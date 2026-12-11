---
title: Button group
description: 'Group related buttons, with optional single or multi selection.'
docs_path: button-group
---

# Button group

`EuiButtonGroup` groups related buttons in a row. Use it for related actions or for radio-like and checkbox-like toggles.

<!-- eui-story id="navigation-euibuttongroup--documentation" label="EuiButtonGroup" height="60" -->

## Usage

- Children API: pass `EuiButton`, `EuiButtonEmpty` or `EuiButtonIcon` as `children`. `EuiToolTip`, `EuiPopover` and `EuiCopy` wrappers are supported.
- Options API (`options` is deprecated, prefer the children API): pass an `options` array for radio or checkbox semantics. Set `type` to `single` (default) or `multi`.
- `legend` is required on both APIs.
- `buttonSize`, `isDisabled` and `hasAriaDisabled` are passed to all children.
- Children API `variant`:
  - `default`: buttons with a gap. Set the gap with `gutterSize`.
  - `segmented`: one connected row. Add `showDividers` for separators. Use `wrap={false}` to stop wrapping. Use `layout="vertical"` only with `EuiButtonIcon`.
  - `selection`: toggle buttons. Every child needs a unique `id`.
- Selection: use `idSelected` for `single` and `idToSelectedMap` for `multi`. Both fire `onChange` with the button `id`.
- `display` styles selection groups: `regular` (default), `highlighted` or `inverse`.
- Use `isIconOnly` for icon-only options.
- Options tooltips: set `toolTipContent` and `toolTipProps` on an option. Without them the browser shows the `label` as a title.
- To show tooltips on disabled buttons, add `hasAriaDisabled`.

## Guidelines

- `segmented` accepts only `EuiButton` or `EuiButtonIcon`, not `EuiButtonEmpty`.
- All `segmented` children must be the same type: all `EuiButton` or all `EuiButtonIcon`.
- `gutterSize` works only with the children API and `variant="default"`.
- In compressed forms, use `buttonSize="compressed"` and `isFullWidth`, unless the group is icon only.

## API

<!-- eui-api definitions="EuiButtonGroup:button/button_group/button_group,EuiButtonGroupChildren:button/button_group/button_group" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
- [Button empty](/docs/components/button-empty/)
- [Tooltip](/docs/components/tooltip/)
