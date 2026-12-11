---
title: Flex grid
description: 'A flex layout for repeated rows of same-width items.'
docs_path: flex-grid
---

# Flex grid

`EuiFlexGrid` lays out repeated, wrapping rows of same-width items. Use `columns` to set how many items sit in a row.

<!-- eui-story id="layout-euiflexgrid--documentation" label="EuiFlexGrid" height="244" -->

## Usage

- Set `columns` between 1 and 4. More would likely break on laptop screens.
- Children must be `EuiFlexItem` elements, direct children of the grid.
- The grid is responsive by default and stacks items vertically on small screens.
- To set columns per breakpoint, pass `responsive={false}` and choose `columns` from `useIsWithinBreakpoints`.
- `direction="column"` fills top-down, then left to right.
- `alignItems` aligns items vertically. `justifyContent` is not supported, as columns are always evenly spaced.
- `gutterSize` sets the spacing between items. The default is `l`.
- `grow` on `EuiFlexItem` is ignored in a grid.

## API

<!-- eui-api definitions="EuiFlexGrid:flex/flex_grid" -->

## Related guidance

- [Flex group](/docs/components/flex-group/)
- [Flex item](/docs/components/flex-item/)
