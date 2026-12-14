---
title: In-memory table
description: 'Sort, paginate and search a full data set in the browser with a table.'
docs_path: in-memory-table
---

# In-memory table

`EuiInMemoryTable` wraps `EuiBasicTable`. It sorts, paginates and searches the `items` array in the browser, so you pass the full data set. Use `EuiBasicTable` when your app handles sorting, paging or search itself.

<!-- eui-story id="tabular-content-euiinmemorytable--documentation" label="EuiInMemoryTable" height="287" width="768" -->

## Usage

Pass every item in `items`. The table filters, sorts and pages this array.

### Sorting

Set `sorting={true}` to enable sorting, then set `sortable: true` on a column to sort by its `field`. Pass a function to `sortable` to sort by a value calculated from the item.

Use `sorting={{ sort: { field, direction } }}` for the initial sort. Set `allowNeutralSort={false}` to stop a third click from clearing the sort.

### Pagination

Set `pagination={true}` to enable paging. Pass an object to set `pageSizeOptions`, `initialPageIndex` or `initialPageSize`.

### Search

Set `search={true}` to add a search bar. Pass `EuiSearchBarProps` to configure it.

`searchFormat="text"` searches plain text. Filters are ignored in this format.

### Selection

Selection needs both `itemId` and `selection`. Use `selection.initialSelected` for uncontrolled selection. Use `selection.selected` with `selection.onSelectionChange` for controlled selection. The example below uses controlled selection.

<!-- eui-story id="tabular-content-euiinmemorytable--documentation-selection" label="EuiInMemoryTable nested" height="183" width="768" -->

### Empty state and extra content

`noItemsMessage` renders when the table is empty. `childrenBetween` renders content between the search bar and the table.

## Guidelines

### Table caption

Set `tableCaption`. It labels the table and its pagination bar.

### Column names

Keep column `name` values stable. Sorting finds the column by `name`.

:::{warning} Column names must be referentially stable
The table relies on referential equality of a column's `name` when sorting. This applies to JSX nodes. Define JSX names outside `render` or memoize them with `useMemo`. Otherwise, sorting and other in-memory comparisons break.
:::

### Page state

Control the page with `pagination.pageIndex` and `pagination.pageSize`. Without them, the table returns to the first page when `items` changes.

`onTableChange` reports page and sort changes. The table already manages this state.

### Filtering in your app

Set `executeQueryOptions.enabled={false}` to skip the table's own search filtering. Use it when your app filters the items first.

If `search.onChange` returns a falsy value, the table does not filter in memory.

### Panels

Set `panelled` outside EUI containers such as `EuiPanel` or `EuiFlyout`.

## API

<!-- eui-api definitions="EuiInMemoryTable:basic_table/in_memory_table" -->

## Related guidance

- [Basic table](/docs/components/basic-table/)
- [Search bar](/docs/components/search-bar/)
