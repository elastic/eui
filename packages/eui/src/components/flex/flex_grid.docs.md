---
title: Flex grid
description: 'A flex layout for repeated rows of same-width items.'
docs_path: flex-grid
---

# Flex grid

`EuiFlexGrid` lays out repeated, wrapping rows of same-width items. Use `columns` to set how many items sit in a row.

<!-- eui-story id="layout-euiflexgrid--basic" label="EuiFlexGrid" height="84" width="768" controls="columns,gutterSize" -->

## Usage

### Columns

`EuiFlexGrid` is a more rigid component than `EuiFlexGroup`. Use it for repeatable rows of same-width items. Set the `columns` prop to anywhere between 1 and 4. More columns would likely break on laptop screens.

Children must be `EuiFlexItem` elements, direct children of the grid. The `grow` prop of `EuiFlexItem` is ignored in a grid, which enforces the same width for each item.

### Responsive flex grids

The grid is responsive by default and stacks items vertically on smaller screens. To customize the number of columns on small or large screens, set `responsive={false}` and pass a `columns` value based on the current breakpoint, for example with `useIsWithinBreakpoints`.

<!-- eui-story id="layout-euiflexgrid--responsive" label="EuiFlexGrid nested" height="84" width="768" -->

### Display customization

#### Align

`alignItems` aligns the items vertically. Unlike `EuiFlexGroup`, the grid does not support `justifyContent`, as columns are always evenly distributed.

<!-- eui-story id="layout-euiflexgrid--align" label="EuiFlexGrid align" height="108" width="768" controls="alignItems" -->

#### Gutter sizing

`gutterSize` sets the spacing between the child `EuiFlexItem` elements. The default is `l`. The grid accepts `none`, `s`, `m`, `l` and `xl`.

#### Changing direction

`direction="column"` re-orients the items so they display top-down, then left to right. The default `row` displays them left to right, then top-down.

<!-- eui-story id="layout-euiflexgrid--column-direction" label="EuiFlexGrid direction" height="84" width="768" controls="direction" -->

### Component type

Use the `component` prop to change the rendered element from the default `div`. The behavior is the same as on [flex group](/docs/components/flex-group/).

## API

<!-- eui-api definitions="EuiFlexGrid:flex/flex_grid" -->

## Related guidance

- [Flex group](/docs/components/flex-group/)
- [Flex item](/docs/components/flex-item/)
