---
title: Data grid
description: 'Display large tabular data with schemas, sorting, column controls and cell actions.'
docs_path: data-grid
---

# Data grid

`EuiDataGrid` shows large amounts of tabular data. Prefer it over an EUI table when there are many columns, the data is fairly uniform, and schemas and sorting matter for comparison. It is stronger at rendering content than at creating it.

<!-- eui-story id="tabular-content-euidatagrid--documentation" label="EuiDataGrid" height="320" -->

## Usage

### Required props

`columns`, `columnVisibility`, `rowCount`, `renderCellValue` and an accessible name (`aria-label` or `aria-labelledby`) are required.

### Cell content

Cells are always truncated. Use cell popovers to show more, either through `renderCellValue` with `isDetails` or through `renderCellPopover`. The example below opens the default popover for long text.

:::{warning} Don't turn off cell expansion when the width of the column is unknown
Set `columns.isExpandable` to `false` only when you know the exact width and number of items in a cell. Control columns with row actions are a good example. Otherwise, several interactive elements in a truncated cell can hide focus.
:::

<!-- eui-story id="tabular-content-euidatagrid--documentation-cell-popover" label="EuiDataGrid cell popover" height="340" -->

### Sorting and pagination

With `inMemory={{ level: 'sorting' }}`, the grid detects schemas and handles pagination and sorting. Your app still owns the sort state. Without `inMemory`, your app handles schemas, sorting and pagination. Use the in-memory mode when you can. The example below sorts in memory.

<!-- eui-story id="tabular-content-euidatagrid--documentation-in-memory" label="EuiDataGrid in-memory" height="207" -->

### Schemas

Schemas set how a column renders and sorts. Add your own with `schemaDetectors`.

### Controls and actions

`leadingControlColumns` and `trailingControlColumns` add checkboxes or action buttons. `columns.cellActions` add actions to a cell. By default only the first 2 actions show beside the expand button.

:::{warning} Cells with actions are always expandable
If `columns.cellActions` is set, `isExpandable` is always `true`. This lets keyboard and screen reader users reach all cell actions.
:::

`renderFooterCellValue` adds a footer row, for example for totals.

### Toolbar

`toolbarVisibility` shows or hides toolbar controls. `additionalControls` adds your own. Use `renderCustomToolbar` only when you need a fully custom layout.

:::{warning} Keep consistency in mind when customizing the toolbar
If you use several grids in an app, users expect the same controls in each. Inconsistent controls can frustrate users.
:::

### Style and row height

`gridStyle` sets the grid style. With `showDisplaySelector.allowDensity`, users can override its padding and font size.

:::{tip} Memoize grid styles
Memoize `gridStyle` or define it outside the component to reduce grid re-renders.
:::

:::{note} Density selector and grid styles
The font size override only works with text that inherits the parent font size, or with elements that use units relative to the parent container.
:::

:::{tip} Styling utility classes
The `euiDataGridRow--marked` and `euiDataGridRow--selected` classes are available to highlight rows. Add them to specific rows with `gridStyle.rowClasses`.
:::

`rowHeightsOptions` sets the row height. The default is 34px.

:::{warning} Rows have minimum height requirements
Rows cannot be shorter than the default height. Smaller values are raised to it. The default of 34 pixels fits one line of text.
:::

:::{warning} Disabling the row height toolbar control
Individual row heights in `rowHeights` are overridden by the toolbar display controls. To stop users from changing them, set `toolbarVisibility.showDisplaySelector.allowRowHeight` to `false`.
:::

### Imperative methods

The `ref` exposes `setIsFullScreen`, `setFocusedCell`, `openCellPopover` and `closeCellPopover`. It also exposes `scrollTo` and `scrollToItem` from react-window.

:::{warning} Accessibility warning regarding `setFocusedCell`
If your grid opens a modal or flyout, using `setFocusedCell` is an accessibility requirement. Restore focus into the grid when the modal or flyout closes, so keyboard and screen reader users are not stranded.
:::

:::{note} Handling cell location
`colIndex` changes when users reorder or hide columns. Indices outside the row count or visible column count throw an error. In paginated or sorted grids, the grid finds the correct row for `rowIndex`.
:::

:::{note} react-window vs. EUI
Unlike EUI's ref methods, `rowIndex` in `scrollToItem` refers to the visible row. `scrollToItem({ rowIndex: 50 })` scrolls to the 51st visible row. `setFocusedCell({ rowIndex: 50 })` uses the 51st row in your data, which can differ when the grid is paginated or sorted.
:::

### Custom body

`renderCustomGridBody` replaces the grid body. It is an escape hatch.

:::{warning}
After you use a custom renderer, you must provide the grid's semantics and aria labels required by the [data grid spec](https://www.w3.org/WAI/ARIA/apg/patterns/grid). Keyboard focus and navigation must still work in an accessible way.
:::

## Guidelines

Constrain the grid's height or width to enable cell virtualization.

:::{warning} Never toggle the height between a value and `undefined`
The grid does not support its height switching to or from `undefined`. This works like React's rule against switching between controlled and uncontrolled inputs.
:::

Inside `EuiFlexGroup` and `EuiFlexItem`, add `min-width: 0` to the item so the grid can shrink.

Inside small containers, the grid hides controls below `minSizeForControls`.

## API

<!-- eui-api definitions="EuiDataGrid:datagrid/data_grid" -->

## Related guidance

- [Tables](/docs/components/basic-table/)
