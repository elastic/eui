---
title: Basic table
description: 'Display rows of data with pagination, sorting, selection and row actions. You control the data.'
docs_path: basic-table
---

# Basic table

`EuiBasicTable` is a high-level component that provides a consistent way to display and manage table data. It displays the `items` you pass it. It doesn't fetch, sort or page data for you.

At its simplest, it needs two props: `items`, an array of objects with one item per row, and `columns`, which defines the table columns and how to get the data for each cell from an item.

<!-- eui-story id="tabular-content-euibasictable--basic" label="EuiBasicTable" height="183" width="768" -->

## Types

For large API-based data, use `EuiBasicTable` and let your backend handle sorting, filtering and caching.

For smaller datasets (hundreds of items or less) that don't use APIs, use [in-memory table](/docs/components/in-memory-table/). It handles pagination, sorting and searching in memory.

Use the [data grid](/docs/components/data-grid/) when you need column controls or cell actions. For fully custom layouts, see [custom tables](/docs/components/custom-table/).

## Usage

### Columns and rows

Pass `items` (one object per row) and `columns` (what each cell shows). Set `tableCaption`. Without it, the table is named "Data Table". Set `rowHeader` to the field that identifies each row.

Use `rowProps` and `cellProps` to customize the appearance of rows and cells. Pass an object, or a function that receives the item (and the column, for cells) and returns an object.

### Column display

Some columns show the value as is. You can customize how others appear in two ways, and you can use both:

- **Data type hints**: set `dataType` (for example `date`, `boolean` or `number`) to tell the table what kind of data the column shows. The table adjusts built-in display for it. For example, numbers are right-aligned.
- **Custom render function**: set `render` to a function that receives the value and the item as a second argument and returns the content of the cell. It can be simple formatting or a complex React component.

The table treats cells with a `render` function as `textOnly: false` by default, which may cause unwanted line breaks. Set `textOnly: true` on text-only renders so the text wraps correctly.

If a column name needs a longer description, use `nameTooltip` to add an icon with a tooltip. This keeps the icon visible even when the text is cut off, which is better than adding a React node to `name` yourself. If the column header is sortable, the tooltip applies to the entire cell instead of just the icon, for better accessibility.

<!-- eui-story id="tabular-content-euibasictable--column-display" label="EuiBasicTable column display" width="768" height="183" -->

### Row IDs

Set `itemId` to a unique value per row. Selection and expanded rows use it.

### Row selection

Set up row selection with `selection`. For automatic selection, where users control what is selected, set the initially selected items with `selection.initialSelected`. Use `selection.onSelectionChange` to track or react to the selection.

For full control, use `selection.selected` instead. It requires `selection.onSelectionChange`. This is useful when you handle selection based on interactions with other parts of your UI.

Use `selection.selectable` to decide per item if it can be selected. `selection.selectableMessage` returns the message shown as a tooltip on an unselectable checkbox.

<!-- eui-story id="tabular-content-euibasictable--row-selection" label="EuiBasicTable row selection" width="768" height="183" -->

### Row actions

Add an "action" column, a special column where you define actions for each row. The basic actions are `button` or `icon` types. You can also create custom actions with `render`. Use `available` and `enabled` to hide or disable an action per item.

Actions follow these rules:

- Only 2 actions are visible per row. When you define more than two, the first 2 `isPrimary` actions stay visible, and all actions appear in a popover opened by an ellipsis button.
- Actions become semi-transparent when you hover over the row. With more than 2 actions, only the ellipsis button stays visible at all times.
- When one or more rows are selected, all individual actions are disabled. Users should use bulk actions outside the table instead.

The example has three actions and selection. Select a row to see the actions disabled.

<!-- eui-story id="tabular-content-euibasictable--row-actions" label="EuiBasicTable row actions" height="183" width="768" -->

### Expanding rows

Provide `itemIdToExpandedRowMap` with the content you want to show inside an expanded row. The key is the row's `itemId`. Add a column with a toggle to open and close the row, as in the example below. Set `isExpander: true` on that column.

When you build the table manually (without `EuiBasicTable`), also set `isExpandedRow` on the row that is revealed.

<!-- eui-story id="tabular-content-euibasictable--toggle-expanded-rows" label="EuiBasicTable expanded rows" height="142" width="768" -->

### Table row classes

Use `rowProps` to highlight rows or apply custom styling. It receives the current item, so you can add classes conditionally:

```tsx
rowProps={(user) => ({
  className: user.online ? 'euiTableRow--marked' : '',
})}
```

<!-- eui-story id="tabular-content-euibasictable--marked-rows" label="EuiBasicTable marked rows" width="768" height="183" -->

:::{tip} There's a styling utility class available: `euiTableRow--marked`
This class highlights rows. Use the `rowProps.className` prop to add the class to specific rows. The utility class also includes hover styles.
:::

### Adding a footer to a table

Add `footer` to a column definition to show a footer. If one or more columns have a `footer`, the footer area appears. Columns without a `footer` show an empty cell to keep the layout consistent. `footer` can be a string, an element or a function that receives the items and the pagination. See [custom tables](/docs/components/custom-table/) for more footer examples.

<!-- eui-story id="tabular-content-euibasictable--with-footer" label="EuiBasicTable with footer" height="303" width="768" -->

### Table layout

`EuiBasicTable` uses a fixed layout by default. Change it to `auto` with `tableLayout`. With `auto`, `truncateText` does not work properly. To set different column widths and still use `truncateText`, set `width` on each column.

You can also set the vertical alignment with `valign` and the horizontal alignment with `align` on a column. `valign` affects the cell contents of the entire column, except the header and footer.

<!-- eui-story id="tabular-content-euibasictable--table-layout" label="EuiBasicTable layout" width="768" height="142" controls="tableLayout" -->

### Responsive tables

Tables are mobile-responsive by default. Below the breakpoint, each row becomes its own card and each header shows above the cell contents. The default breakpoint is the `m` window size. Change it with `responsiveBreakpoint`, for example `responsiveBreakpoint="s"`.

To never make the table responsive (for tables with very few columns), set `responsiveBreakpoint={false}`. To always render it in the mobile-friendly way, set `true`.

To customize how cells look on mobile versus desktop, use `mobileOptions` on a column. It can set a different `render`, hide the header, `enlarge` the cell, set `width` or hide the column with `show: false`. You can also pass it to `EuiTableRowCell` directly.

<!-- eui-story id="tabular-content-euibasictable--always-responsive" label="EuiBasicTable mobile layout" width="768" height="219" -->

### Inline scrolling

`scrollableInline` (beta) adds horizontal scrolling on overflow. It sets the minimum table width to 100% and lets the table grow beyond that when the content doesn't fit.

It is recommended for all high-density tables, so they adjust to all screen resolutions and extend what `responsiveBreakpoint` provides on its own. Use `width`, `minWidth` and `maxWidth` on columns to fit column sizes to the data they show. For best results, never use container- or viewport-relative length units like `%`, `vw` or `cqw`.

Inline scrolling switches `tableLayout` to `auto` automatically, because the table width then depends on its cell widths.

Turn on `stickyScrollbar` together with inline scrolling for best results across all devices.

<!-- eui-story id="tabular-content-euibasictable--inline-scrolling" label="EuiBasicTable inline scrolling" width="768" height="160" -->

### Manual pagination and sorting

`pagination` and `sorting` only control the UI: sorting arrows and page numbers. They don't paginate or sort your `items`. Page and sort `items` yourself in `onChange`, which is required when either is set.

This is mainly useful for large amounts of API-based data, where storing or sorting all rows in memory would cause performance problems. Your backend should handle sorting, filtering and caching asynchronously.

:::{tip} Smaller datasets
For smaller datasets (hundreds of items or less) that don't use APIs, use [in-memory table](/docs/components/in-memory-table/). It handles pagination, sorting and searching in memory.
:::

The example pages and sorts a small list in `onChange`.

<!-- eui-story id="tabular-content-euibasictable--pagination-and-sorting" label="EuiBasicTable paging and sorting" height="223" width="768" -->

#### Pagination

Set up pagination with the `pagination` prop.

#### Sorting

Set up column sorting with the `sorting` prop and mark sortable columns with `sortable: true`. To enable sorting for every column, pass `enableAllColumns: true` to `sorting`. To stop users from changing the sort, pass `readOnly: true` to `sorting` or to individual columns.

:::{warning} Unique identifiers required for sorting
Make sure each row has a unique identifier by setting `itemId`. Duplicate identifiers can make sorting show incorrect results, such as fewer items than expected.
:::

## Guidelines

### Row action names and descriptions

`action.name` and `action.description` should be different. The name is a short identifier. The description explains the purpose of the action or gives hints.

If you can't write a meaningful description, set the exact same string for both. The tooltip is then visual-only, and screen readers don't announce the text twice.

## API

<!-- eui-api definitions="EuiBasicTable:basic_table/basic_table,EuiTableFieldDataColumnType:basic_table/table_types,EuiTableComputedColumnType:basic_table/table_types,EuiTableActionsColumnType:basic_table/table_types,EuiTableSortingType:basic_table/table_types,EuiTableSelectionType:basic_table/table_types,Pagination:basic_table/pagination_bar,Criteria:basic_table/basic_table" -->

## Related guidance

- [In-memory table](/docs/components/in-memory-table/)
- [Custom tables](/docs/components/custom-table/)
- [Data grid](/docs/components/data-grid/)
- [Pagination](/docs/components/pagination/)
