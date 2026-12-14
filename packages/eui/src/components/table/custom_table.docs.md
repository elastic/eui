---
title: Custom table
description: 'Build a table by hand from EUI table building blocks when basic and in-memory tables are not flexible enough.'
docs_path: custom-table
---

# Custom table

`EuiTable` and its building blocks let you compose a table by hand. Use them only when [`EuiBasicTable`](/docs/components/basic-table/) and [`EuiInMemoryTable`](/docs/components/in-memory-table/) are not flexible enough.

<!-- eui-story id="tabular-content-euitable-euitable--documentation" label="EuiTable" height="143" width="768" controls="compressed,hasBackground" -->

## Usage

### Building the table

Compose the table with `EuiTable`. Put header cells in `EuiTableHeader` with `EuiTableHeaderCell`, and rows in `EuiTableBody` with `EuiTableRow` and `EuiTableRowCell`. Add `EuiTableFooter` with `EuiTableFooterCell` for totals.

### Sorting, selection and actions

:::{note} Selection and filtering
Custom tables must completely handle their own selection and filtering.
:::

Sort with `onSort`, `isSorted` and `isSortAscending` on `EuiTableHeaderCell`. The example below sorts the rows in state when the header is clicked.

<!-- eui-story id="tabular-content-euitable-euitable--documentation-sorting" label="EuiTable sorting" height="184" width="768" -->

For selection, use `EuiTableHeaderCellCheckbox` and `EuiTableRowCellCheckbox`, and set `hasSelection` and `isSelected` on `EuiTableRow`. For actions, set `hasActions` on the actions `EuiTableRowCell` and on `EuiTableRow`.

### Pagination

`EuiTablePagination` is a separate component. Place it below the table.

## Guidelines

### Mobile layout

:::{note} Mobile headers
You must set `mobileOptions.header` on every `EuiTableRowCell`. Mobile cards use it as the column label.

To add mobile selection and filter toolbars, put them in `EuiTableHeaderMobile`. It renders nothing when the table is not in card layout. Add mobile sorting with `EuiTableSortMobile` and its `items`.
:::

Use `mobileOptions.show: false` to hide a cell on mobile, or `mobileOptions.only: true` for a cell that shows only on mobile.

Use `responsiveBreakpoint` on `EuiTable` to set when the table turns into cards. The default is `m`. Pass `false` to never collapse, or `true` to always use cards.

### Cell content

:::{note} Cell text behavior
Cell content is wrapped in a text element by default (`textOnly`). Set `textOnly={false}` if content must be a direct child of the cell.

Set `truncateText` for single-line truncation. Use `truncateText={{ lines: n }}` for multi-line truncation.
:::

### Long tables

`stickyHeader` (beta) keeps the header visible while scrolling. Use it only where the table can grow longer than the viewport.

`stickyScrollbar` (beta) keeps the horizontal scrollbar reachable. It requires `scrollableInline`. Use `scrollableInline` with `tableLayout="auto"`.

### Accessibility

Set an `aria-label` on each `EuiTablePagination` and set its `aria-controls` to the table's `id`. Give icon-only header cells a text label with `EuiScreenReaderOnly`. Give icon buttons and checkboxes in cells an `aria-label`.

`readOnly` on `EuiTableHeaderCell` shows the sort state without a sort button.

## API

<!-- eui-api definitions="EuiTable:table/table,EuiTableBody:table/table_body,EuiTableFooter:table/table_footer,EuiTableFooterCell:table/table_footer_cell,EuiTableHeader:table/table_header,EuiTableHeaderCell:table/table_header_cell,EuiTableHeaderCellCheckbox:table/table_header_cell_checkbox,EuiTablePagination:table/table_pagination/table_pagination,EuiTableRow:table/table_row,EuiTableRowCell:table/table_row_cell,EuiTableRowCellCheckbox:table/table_row_cell_checkbox,EuiTableHeaderMobile:table/mobile/table_header_mobile,EuiTableSortMobile:table/mobile/table_sort_mobile,EuiTableSortMobileItem:table/mobile/table_sort_mobile_item" -->

## Related guidance

- [Basic table](/docs/components/basic-table/)
- [In-memory table](/docs/components/in-memory-table/)
- [Table layout guidelines](/docs/patterns/table-layout/)
- [Data grid](/docs/components/data-grid/)
