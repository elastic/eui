---
title: Basic table
description: 'Display rows of data with pagination, sorting, selection and row actions. You control the data.'
docs_path: basic-table
---

# Basic table

`EuiBasicTable` displays the `items` you pass it. It doesn't fetch, sort or page data for you. Use [in-memory table](/docs/components/in-memory-table/) for smaller datasets that don't come from an API.

<!-- eui-story id="tabular-content-euibasictable--documentation" label="EuiBasicTable" height="487" -->

## Usage

### Columns and rows

Pass `items` (one object per row) and `columns` (what each cell shows). Set `tableCaption`. Without it, the table is named "Data Table".

Set `rowHeader` to the field that identifies each row. Use `render` on a column for custom cell content. Set `textOnly: true` on text-only renders. Otherwise, cells can wrap onto unwanted line breaks.

### Pagination and sorting

`pagination` and `sorting` only control the UI. Page and sort `items` yourself in `onChange`, which is required when either is set.

### Row IDs

Set `itemId` to a unique value per row. Selection and expanded rows use it. Duplicate values can make sorting show the wrong rows.

### Selection

Use `selection.initialSelected` for uncontrolled selection. Use `selection.selected` with `selection.onSelectionChange` for controlled selection.

### Expanded rows

Use `itemIdToExpandedRowMap` to show content under a row.

## Guidelines

### Choosing a table

Use [in-memory table](/docs/components/in-memory-table/) for hundreds of items or fewer that don't come from an API. For large API-based data, let your backend handle sorting, filtering and caching.

Use the [data grid](/docs/components/data-grid/) when you need column controls or cell actions.

### Row actions

Only 2 actions show per row. With more, the first 2 `isPrimary` actions stay visible, and all actions move into an ellipsis popover.

Individual row actions are disabled while rows are selected. Put bulk actions outside the table.

Give `action.name` and `action.description` different values. The name is short. The description explains the action. If no useful description exists, set the same string for both. The tooltip is then visual-only, and screen readers don't announce it twice.

### Table layout

The table layout is `fixed`. `tableLayout="auto"` stops `truncateText` from working. Set `width` on each column instead.

### Mobile

Tables switch to cards below the `m` breakpoint. Change it with `responsiveBreakpoint`. Use `mobileOptions` on a column to change its mobile cell, or `show: false` to hide it on mobile.

### Horizontal scrolling

`scrollableInline` (beta) adds horizontal scrolling. It sets `tableLayout` to `auto` and is recommended for high-density tables. Set `width`, `minWidth` and `maxWidth` on columns, and avoid `%`, `vw` and `cqw` units.

## API

<!-- eui-api definitions="EuiBasicTable:basic_table/basic_table" -->

## Related guidance

- [In-memory table](/docs/components/in-memory-table/)
- [Custom tables](/docs/components/custom-table/)
- [Data grid](/docs/components/data-grid/)
- [Pagination](/docs/components/pagination/)
