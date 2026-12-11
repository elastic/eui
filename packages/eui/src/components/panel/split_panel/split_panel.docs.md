---
title: Split panel
description: 'Join an outer panel with several inner panels in a column or row.'
docs_path: split-panel
---

# Split panel

`EuiSplitPanel` is a composition of one outer and several inner [panels](/docs/components/panel/). Use `EuiSplitPanel.Outer` and `EuiSplitPanel.Inner`.

<!-- eui-story id="layout-euisplitpanel--documentation" label="EuiSplitPanel" height="124" -->

## Usage

- Both parts accept the same props as `EuiPanel`, except a few that would break the layout. `Outer` has no `paddingSize`.
- `direction` is `column` (default) or `row`.
- A `row` stacks on small screens. Pass breakpoint names, for example `['xs', 's']`, to `responsive` to change where it stacks. Use `responsive={false}` to turn it off.
- Panels grow to fill the space. Set `grow={false}` on `Outer` or on an `Inner` to stop that.
- Use `color` on `Inner` to shade a part, for example `subdued`.

## API

<!-- eui-api definitions="_EuiSplitPanelOuter:panel/split_panel/split_panel,_EuiSplitPanelInner:panel/split_panel/split_panel" -->

## Related guidance

- [Panel](/docs/components/panel/)
