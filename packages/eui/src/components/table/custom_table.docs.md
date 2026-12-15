---
title: Custom table
description: 'Build a table by hand from EUI table building blocks when basic and in-memory tables are not flexible enough.'
docs_path: custom-table
---

# Custom table

`EuiTable` and its building blocks let you compose a table by hand. Use them only when [`EuiBasicTable`](/docs/components/basic-table/) and [`EuiInMemoryTable`](/docs/components/in-memory-table/) are not flexible enough.

<!-- eui-story id="tabular-content-euitable-euitable--basic" label="EuiTable" height="143" width="768" controls="compressed,hasBackground" -->

## Usage

### Building the table

Compose the table with `EuiTable`. Put header cells in `EuiTableHeader` with `EuiTableHeaderCell`, and rows in `EuiTableBody` with `EuiTableRow` and `EuiTableRowCell`. Add `EuiTableFooter` with `EuiTableFooterCell` for totals.

Custom tables give you full control, so they also leave you to handle behavior that `EuiBasicTable` and `EuiInMemoryTable` do for you: selection, filtering, sorting, pagination and the mobile layout. The sections below cover each.

### Sorting

Sort with `onSort`, `isSorted` and `isSortAscending` on `EuiTableHeaderCell`. The example below sorts the rows in state when a header is clicked.

<!-- eui-story id="tabular-content-euitable-euitable--sorting" label="EuiTable sorting" height="184" width="768" -->

Set `readOnly` on a header cell to show the sort state without a sort button.

### Selection and filtering

:::{note} Selection and filtering
Custom tables must completely handle their own selection and filtering.
:::

For selection, use `EuiTableHeaderCellCheckbox` and `EuiTableRowCellCheckbox`, and set `hasSelection` and `isSelected` on `EuiTableRow`. Keep the selected rows in your own state.

<!-- eui-story id="tabular-content-euitable-euitable--selection" label="EuiTable selection" height="184" width="768" -->

### Actions

For row actions, set `hasActions` on the actions `EuiTableRowCell` and on `EuiTableRow`.

<!-- eui-story id="tabular-content-euitable-euitable--row-actions" label="EuiTable actions" height="143" width="768" -->

### Pagination

[`EuiTablePagination`](/docs/components/table-pagination/) is a separate component. Place it below the table and handle the page and page size in your own state.

<!-- eui-story id="tabular-content-euitable-euitable--pagination" label="EuiTable pagination" height="314" width="768" -->

### Sticky headers (beta)

Set `stickyHeader` to keep the table header fixed at the top of the viewport while users scroll through a long table. It keeps the column context visible and matches the scrolling of `EuiDataGrid`. Use it only where the table can grow longer than the viewport.

<!-- eui-story id="tabular-content-euitable-euitable--sticky-header" label="EuiTable sticky header" height="240" width="768" controls="stickyHeader" -->

### Sticky horizontal scrollbar (beta)

When a table is taller than the viewport, the horizontal scrollbar at the bottom is hard to reach. Set `stickyScrollbar` to show a scrollbar that sticks to the bottom of the viewport when needed. It requires `scrollableInline`, which lets the table grow wider than its container and scroll on overflow. Use `scrollableInline` only with `tableLayout="auto"`.

<!-- eui-story id="tabular-content-euitable-euitable--sticky-scrollbar" label="EuiTable sticky scrollbar" height="260" width="768" controls="stickyScrollbar" -->

## Guidelines

### Mobile headers

:::{note} Mobile headers
You must set `mobileOptions.header` on every `EuiTableRowCell`, equal to its column header. Mobile cards use it as the label of each cell.

To add mobile selection and filter toolbars, put them in `EuiTableHeaderMobile`. It renders nothing when the table is not in card layout. Add mobile sorting with `EuiTableSortMobile` and its `items`, built from `EuiTableSortMobileItem`.
:::

Use `mobileOptions.show: false` to hide a cell on mobile, or `mobileOptions.only: true` for a cell that shows only on mobile. For example, use a mobile-only cell for a label that the desktop header already provides.

<!-- eui-story id="tabular-content-euitable-euitable--mobile-headers" label="EuiTable mobile headers" height="252" width="768" -->

### Mobile breakpoint

Use `responsiveBreakpoint` on `EuiTable` to set when the table turns into cards. The default is `m`. Pass `false` to never collapse, or `true` to always use cards.

<!-- eui-story id="tabular-content-euitable-euitable--responsive-breakpoint" label="EuiTable responsive breakpoint" height="204" width="768" controls="responsiveBreakpoint" -->

### Cell content

:::{note} Cell text behavior
Cell content is wrapped in a text element by default (`textOnly`). Set `textOnly={false}` if the content must be a direct child of the cell.

Set `truncateText` on a cell for single-line truncation. Use `truncateText={{ lines: n }}` for multi-line truncation.
:::

<!-- eui-story id="tabular-content-euitable-euitable--cell-content" label="EuiTable cell content" height="126" width="768" -->

### Column sizing

Set `width`, `minWidth` and `maxWidth` on header and body cells so each column fits its content. Keep the header title short and give the column enough `minWidth` to show it in full. Use `em` for text columns and `px` for fixed-size content such as plots.

<!-- eui-do id="tabular-content-euitable-euitable--column-sized-to-content" text="Size columns to fit their content. Headers are fully readable and cells use space efficiently." height="145" -->
<!-- eui-dont id="tabular-content-euitable-euitable--column-too-narrow" text="Leave too little space for the column name or body content." height="145" -->

### Text alignment

Right-align numbers and metrics with `align="right"` so digits and decimal places line up. Keep standard text left-aligned (the default), center booleans and icons, and right-align actions.

<!-- eui-do id="tabular-content-euitable-euitable--right-aligned-numbers" text="Right-align numbers so digits and decimal places line up for easy comparison." height="184" -->
<!-- eui-dont id="tabular-content-euitable-euitable--left-aligned-numbers" text="Left-align numbers. Magnitudes become harder to compare at a glance." height="184" -->

### Accessibility

Set an `aria-label` on each `EuiTablePagination` and set its `aria-controls` to the table's `id`. Give icon-only header cells a text label with `EuiScreenReaderOnly`. Give icon buttons and checkboxes in cells an `aria-label`.

## API

<!-- eui-api definitions="EuiTable:table/table,EuiTableBody:table/table_body,EuiTableFooter:table/table_footer,EuiTableFooterCell:table/table_footer_cell,EuiTableHeader:table/table_header,EuiTableHeaderCell:table/table_header_cell,EuiTableHeaderCellCheckbox:table/table_header_cell_checkbox,EuiTablePagination:table/table_pagination/table_pagination,EuiTableRow:table/table_row,EuiTableRowCell:table/table_row_cell,EuiTableRowCellCheckbox:table/table_row_cell_checkbox,EuiTableHeaderMobile:table/mobile/table_header_mobile,EuiTableSortMobile:table/mobile/table_sort_mobile,EuiTableSortMobileItem:table/mobile/table_sort_mobile_item" -->

## Related guidance

- [Basic table](/docs/components/basic-table/)
- [In-memory table](/docs/components/in-memory-table/)
- [Table layout guidelines](/docs/patterns/table-layout/)
- [Data grid](/docs/components/data-grid/)
