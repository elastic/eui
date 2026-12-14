---
title: Split panel
description: 'Join an outer panel with several inner panels in a column or row.'
docs_path: split-panel
---

# Split panel

`EuiSplitPanel` joins one outer and several inner [panels](/docs/components/panel/). Use `EuiSplitPanel.Outer` and `EuiSplitPanel.Inner`.

<!-- eui-story id="layout-euisplitpanel--documentation" label="EuiSplitPanel" height="76" width="768" controls="direction" -->

## Types

`direction` sets the layout. `column` (default) stacks the inner panels on top of each other. `row` puts them side by side.

## Usage

### Props

`Outer` and `Inner` accept the same props as `EuiPanel`, except a few that would break the layout. `Outer` has no `paddingSize`.

### Responsive row

A `row` stacks on small screens. Pass breakpoint names, such as `['xs', 's']`, to `responsive` to change where it stacks. Use `responsive={false}` to turn this off.

### Sizing and color

Panels grow to fill the space. Set `grow={false}` on `Outer` or on an `Inner` to stop that. Use `color` on `Inner` to shade one part, for example `subdued`.

## API

<!-- eui-api definitions="_EuiSplitPanelOuter:panel/split_panel/split_panel,_EuiSplitPanelInner:panel/split_panel/split_panel" -->

## Related guidance

- [Panel](/docs/components/panel/)
