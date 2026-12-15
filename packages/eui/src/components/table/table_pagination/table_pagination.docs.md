---
title: Table pagination
description: 'A rows-per-page selector combined with page navigation, for tables.'
docs_path: table-pagination
---

# Table pagination

`EuiTablePagination` combines a "Rows per page" selector with page navigation. Use it with tables.

<!-- eui-story id="tabular-content-euitable-euitablepagination--basic" label="EuiTablePagination" height="60" width="768" -->

## Types

`EuiTablePagination` adds a "Rows per page" selector to [`EuiPagination`](/docs/components/pagination/). For a custom list without a page size, use `EuiPagination` alone. [Basic table](/docs/components/basic-table/) and [In-memory table](/docs/components/in-memory-table/) have table pagination built in.

## Usage

### Pages and page size

Set `pageCount` and `activePage` as with `EuiPagination`. Set `itemsPerPage` to the selected "Rows per page" value. The default is `10`. The choices come from `itemsPerPageOptions`, which defaults to `[10, 25, 50]`.

When the page size changes, handle `onChangeItemsPerPage` and reset `activePage` to `0`.

### Showing all rows

Pass `0` in `itemsPerPageOptions` to add a "Show all rows" option. When it is the selected `itemsPerPage`, the button reads "Showing all rows" and the page navigation is hidden.

<!-- eui-story id="tabular-content-euitable-euitablepagination--showing-all-rows" label="EuiTablePagination showing all rows" height="52" width="768" -->

### Hiding the selector

Set `showPerPageOptions` to `false` to hide the "Rows per page" selector.

<!-- eui-story id="tabular-content-euitable-euitablepagination--without-per-page-options" label="EuiTablePagination without selector" height="60" width="768" controls="showPerPageOptions" -->

## Guidelines

### Accessibility

:::{accessibility}
Give it a descriptive `aria-label`. Set `aria-controls` to the `id` of the table.
:::

### Give users control

A "Rows per page" option is often enough to let users control how much data they see at once. Keep the choices simple, 2 or 3 options, and do not overload users with many.

Show the selector only when there are more rows than the smallest option. For example, if there are 9 rows and the smallest option is 10, hide it. For shorter sets of data, add a "Show all rows" option.

### Optimize defaults

Most users do not change the default view, so pick defaults that fit the total. A list of 1000+ results should not start at 10 rows per page, but at 20 or 50. Reduce complexity as the number of entries grows.

These are samples of the controls to offer for the number of entries:

| Total entries | Rows per page options | Pagination style |
| --- | --- | --- |
| 0 | Use [`EuiEmptyPrompt`](/docs/components/empty-prompt/) in place of the table | N/A |
| Less than 50 | Show 10, but allow all | Numbered, few pages |
| 51 - 100 | 10, 20, all | Numbered |
| 101 - 200 | 10, 20, 50 | Numbered or compressed |
| More than 200 | 20, 50, 100 | Numbered or indeterminate |
| Unknown | Depends on what you expect the total entries to be | Indeterminate |

See [Pagination](/docs/components/pagination/) for the numbered, compressed and indeterminate styles. If the total is unknown, make a best guess from the context of the table: whether there will most likely be tens or thousands of results. The complexity of the data also matters, which is why the table is only a sample.

### Saved state

When you provide pagination, page size options and filters, always save the user's state. This matters most when the data has links that take the user away from the view. Going back to find the filters and page reset is frustrating. For example, store the page index and page size in `localStorage` and restore them on load.

### Other pagination guidance

Lead with filters and search, show the total result count, say what is shown when the total is unknown, and avoid infinite scrolling. These apply to all pagination and are covered on the [Pagination](/docs/components/pagination/) page.

## API

<!-- eui-api definitions="EuiTablePagination:table/table_pagination/table_pagination" -->

## Related guidance

- [Pagination](/docs/components/pagination/)
- [Basic table](/docs/components/basic-table/)
