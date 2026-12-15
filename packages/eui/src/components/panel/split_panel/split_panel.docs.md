---
title: Split panel
description: 'Join an outer panel with several inner panels in a column or row.'
docs_path: split-panel
---

# Split panel

`EuiSplitPanel` joins one outer and several inner [panels](/docs/components/panel/). Use `EuiSplitPanel.Outer` and `EuiSplitPanel.Inner`.

<!-- eui-story id="layout-euisplitpanel--basic" label="EuiSplitPanel" height="76" width="768" controls="direction" -->

## Types

`EuiSplitPanel` is a namespaced component. Use `EuiSplitPanel.Outer` for the container and `EuiSplitPanel.Inner` for each part.

`direction` sets the layout. `column` (default) stacks the inner panels on top of each other. `row` puts them side by side.

## Usage

### Props

`Outer` and `Inner` accept the same props as [`EuiPanel`](/docs/components/panel/), except a few that would break the visual layout. `Outer` has no `paddingSize`.

### Responsive row

A `row` stacks on small screens. Pass breakpoint names, such as `['xs', 's']`, to `responsive` to change where it stacks. Use `responsive={false}` to turn this off.

<!-- eui-story id="layout-euisplitpanel--responsive-row" label="EuiSplitPanel responsive row" height="124" width="768" -->

### Sizing and color

`Outer` does not grow by default. Set `grow` on it to fill the height of its `EuiFlexItem`. `Inner` panels grow to share the space of the outer panel. Set `grow={false}` on an `Inner` to size it to its content. Use `color` on `Inner` to shade one part, for example `subdued`.

<!-- eui-story id="layout-euisplitpanel--grow" label="EuiSplitPanel nested" height="175" -->

## API

<!-- eui-api definitions="_EuiSplitPanelOuter:panel/split_panel/split_panel,_EuiSplitPanelInner:panel/split_panel/split_panel" -->

## Related guidance

- [Panel](/docs/components/panel/)
