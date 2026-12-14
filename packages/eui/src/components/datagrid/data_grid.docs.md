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

Cells are always truncated. Use cell popovers to show more, either through `renderCellValue` with `isDetails` or through `renderCellPopover`.

### Sorting and pagination

With `inMemory={{ level: 'sorting' }}`, the grid detects schemas and handles pagination and sorting. Your app still owns the sort state. Without `inMemory`, your app handles schemas, sorting and pagination. Use the in-memory mode when you can.

### Schemas

Schemas set how a column renders and sorts. Add your own with `schemaDetectors`.

### Controls and actions

`leadingControlColumns` and `trailingControlColumns` add checkboxes or action buttons. `columns.cellActions` add actions to a cell. A cell with actions is always expandable, and by default only the first 2 actions show beside the expand button.

`renderFooterCellValue` adds a footer row, for example for totals.

### Toolbar

`toolbarVisibility` shows or hides toolbar controls. `additionalControls` adds your own. Use `renderCustomToolbar` only when you need a fully custom layout. Keep toolbars consistent across grids.

### Style and row height

`gridStyle` sets the grid style. Memoize it or define it outside the component. With `showDisplaySelector.allowDensity`, users can override its padding and font size.

`rowHeightsOptions` sets the row height. The default is 34px.

### Imperative methods

The `ref` exposes `setIsFullScreen`, `setFocusedCell`, `openCellPopover` and `closeCellPopover`. If a modal or flyout opens from the grid, restore focus with `setFocusedCell` when it closes.

### Custom body

`renderCustomGridBody` replaces the grid body. It is an escape hatch. You must provide the grid's semantics and aria labels.

## Guidelines

Constrain the grid's height or width to enable cell virtualization. Never switch the grid's `height` between a value and `undefined`.

Inside `EuiFlexGroup` and `EuiFlexItem`, add `min-width: 0` to the item so the grid can shrink.

Inside small containers, the grid hides controls below `minSizeForControls`.

## API

<!-- eui-api definitions="EuiDataGrid:datagrid/data_grid" -->

## Related guidance

- [Tables](/docs/components/basic-table/)
