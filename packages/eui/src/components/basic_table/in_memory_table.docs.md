---
title: In-memory table
description: 'Sort, paginate and search a full data set in the browser with a table.'
docs_path: in-memory-table
---

# In-memory table

`EuiInMemoryTable` is a higher-level wrapper around [`EuiBasicTable`](/docs/components/basic-table/). It handles selection, search, sorting and pagination in memory for you, within certain preset configurations. It takes the full set of data, which must include all possible items.

Use `EuiBasicTable` when your app handles sorting, paging or search itself.

:::{warning} Column names must be referentially stable
`EuiInMemoryTable` relies on referential equality of a column's `name` field when sorting by that column. This applies particularly to JSX nodes.

If your JSX `name` is not defined outside a component `render` cycle, or is not memoized with `useMemo`, it breaks sorting and other in-memory comparisons.
:::

<!-- eui-story id="tabular-content-euiinmemorytable--basic" label="EuiInMemoryTable" height="287" width="768" -->

## Usage

Pass every item in `items`. The table filters, sorts and pages this array.

### Table selection

To enable selection, pass both `itemId` and `selection`. Both controlled and uncontrolled selection are supported.

- **Uncontrolled:** pass an array of items to `selection.initialSelected` to select them at the start. Use `selection.onSelectionChange` to track or respond to the items users select.
- **Controlled:** use `selection.selected` instead. It requires `selection.onSelectionChange`. This is useful when you want to handle table selection based on user interaction with another part of the UI.

Use `selection.selectable` to say per item whether it can be selected. Use `selection.selectableMessage` to set the message shown in a tooltip on an unselectable checkbox, for example "User is currently offline".

The table can also show messages, errors and a loading indication. Use `noItemsMessage` for the empty state, `error` for an error message and `loading` while data loads.

The example below uses controlled selection.

<!-- eui-story id="tabular-content-euiinmemorytable--selection" label="EuiInMemoryTable nested" height="183" width="768" -->

### Sorting

Set `sorting={true}` to enable sorting, then set `sortable: true` on a column to sort by its `field`.

Use `sorting={{ sort: { field, direction } }}` for the initial sort. Set `allowNeutralSort={false}` to stop a third click from clearing the sort.

<!-- eui-story id="tabular-content-euiinmemorytable--sorting" label="EuiInMemoryTable sorting" height="331" width="768" -->

### Custom sort values

Sometimes the value displayed in a column is not appropriate for sorting, for example when you pre-format values to be human readable. In these cases, pass a function to `sortable` instead of `true` or `false`. The function extracts or calculates the intended sort value for each item.



```tsx
const columns = [
  { field: 'animal', name: 'Animal', sortable: true },
  {
    name: 'Weight',
    render: ({ weight }) => `${weight / 1000}kg`,
    sortable: ({ weight }) => weight,
  },
];
```

<!-- eui-story id="tabular-content-euiinmemorytable--custom-sort-values" label="EuiInMemoryTable custom sort values" height="331" width="768" -->

### Pagination

Set `pagination={true}` to enable paging. Pass an object to set `pageSizeOptions`, `initialPageIndex` or `initialPageSize`.

<!-- eui-story id="tabular-content-euiinmemorytable--pagination" label="EuiInMemoryTable pagination" height="339" width="768" -->

### Controlled pagination

By default, `EuiInMemoryTable` resets its page index when it receives a new `items` array. To avoid this, the `pagination` object takes an optional `pageIndex` that you control yourself. `pageSize` can be controlled the same way. Both are provided to your app in the `onTableChange` callback.

This is useful when `items` updates often, for example when your app refreshes the data every second. Your app keeps the pagination state, so the updates don't reset it.

`onTableChange` reports page and sort changes. It is informational only. The table already manages this state, so don't use it to set the table's own state.

### Searching

Set `search={true}` to add a search bar. Pass an `EuiSearchBarProps` object to configure it, for example `box.incremental`, `box.schema` and `filters`. For the syntax and configuration this prop accepts, see [Search bar](/docs/components/search-bar/).

The example below shows a search bar with incremental search, a query schema and two filters.

<!-- eui-story id="tabular-content-euiinmemorytable--search" label="EuiInMemoryTable search" height="288" width="768" -->

`searchFormat="text"` searches plain text. Use it when users need to search for special characters such as quotes, parentheses and colons, which are reserved for the default `eql` syntax and cause errors. Filters are ignored in this format.

#### Search callback

To intercept the search value when it changes, pass `search.onChange`. This lets you run your own search logic, for example a request to a server. Set `loading` on the table while the request runs.

If `search.onChange` returns a falsy value, the table does not filter in memory. Return a truthy value to also keep the in-memory filtering.

#### External state

To use external and internal search or filter state together, pass the query to `search.query` and keep it in your own state from `search.onChange`. Update it when the query text changes and there is no `error`. Setting the query from outside, for example from a facet button, updates the search bar and filters the table.

If your app has already filtered `items` for a controlled query, set `executeQueryOptions.enabled={false}` to skip the table's own filtering.

### Empty state and extra content

`noItemsMessage` renders when the table is empty. `childrenBetween` renders content between the search bar and the table.

<!-- eui-story id="tabular-content-euiinmemorytable--empty-state" label="EuiInMemoryTable empty state" height="107" width="768" -->

### Panelled layout

To increase contrast between the page and the table contents with its navigation controls, set `panelled`. Do this outside EUI containers such as `EuiPanel` or `EuiFlyout`.

The panelled layout adds a rounded border around the whole table and changes the background of the pagination bar to `backgroundBaseSubdued`.

#### Custom panels

You can create your own supporting panels for toolbars and other features with the `useEuiBasicTablePanelProps` hook. Spread the props it returns on your element, and pass the panels to `childrenBetween`. The hook is in beta. The example below adds a custom panel to a panelled table.

<!-- eui-story id="tabular-content-euiinmemorytable--with-custom-panel" label="EuiInMemoryTable panelled" height="186" width="768" -->

## Guidelines

### Table caption

Set `tableCaption`. It labels the table and its pagination bar.

### Column names

Keep column `name` values stable. Sorting finds the column by `name`. See the warning at the top of the page.

## API

<!-- eui-api definitions="EuiInMemoryTable:basic_table/in_memory_table" -->

## Related guidance

- [Basic table](/docs/components/basic-table/)
- [Search bar](/docs/components/search-bar/)
