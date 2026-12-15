---
title: Pagination
description: 'Moves between pages of a custom list of results.'
docs_path: pagination
---

# Pagination

`EuiPagination` moves between pages of a custom list or table. Some components, like `EuiBasicTable`, have pagination built in.

<!-- eui-story id="navigation-euipagination-euipagination--basic" label="EuiPagination" height="60" width="768" controls="compressed,pageCount" -->

## Types

`EuiPagination` accepts a total `pageCount` and shows up to 5 consecutive pages, with shortcuts to the first and last page. Use `compressed` for a smaller footprint (see [Compressed and responsive](#compressed-and-responsive)).

For tables, use the pagination built into [Basic table](/docs/components/basic-table/), or [Table pagination](/docs/components/table-pagination/) for a combined "Rows per page" and pagination set.

## Usage

### Page count and active page

`EuiPagination` does not keep its own state. Set `pageCount` to the total number of pages. The parent keeps `activePage` (zero-based) and updates it in `onPageClick`.

### Few pages

The UI simplifies when there are fewer pages than the maximum number of visible pages.

<!-- eui-story id="navigation-euipagination-euipagination--few-pages" label="Few pages" height="52" width="768" -->

### Centered pagination

Wrap `EuiPagination` in an `EuiFlexGroup` with `justifyContent="spaceAround"` and an `EuiFlexItem` with `grow={false}` to center it in a layout.

<!-- eui-story id="navigation-euipagination-euipagination--centered" label="Centered pagination" height="52" width="768" -->

### Compressed and responsive

`compressed` minimizes the horizontal footprint. It replaces the numbered buttons with static "X of Y" text and relies on the first, last, next and previous icon buttons to navigate.

The same view shows when `responsive` is not `false`. It switches to the compressed view on the given [named breakpoints](/docs/getting-started/theming/tokens/breakpoints/). The default is `['xs', 's']`.

<!-- eui-story id="navigation-euipagination-euipagination--compressed" label="Compressed pagination" height="52" width="768" -->

### Indeterminate page count

When the total number of pages cannot be known, set `pageCount` to `0`. This removes the page numbers and leaves only the arrow buttons. Without a total, the last page button passes `-1` as `activePage`.

<!-- eui-story id="navigation-euipagination-euipagination--indeterminate-page-count" label="Indeterminate page count" height="52" width="768" -->

### Paged content

Set `aria-controls` to the ID of the paged content. The content is focused when the page changes.

### Custom pagination

To build your own layout, combine `EuiPagination` with `EuiFlexGroup` and an `EuiPopover` with an `EuiContextMenuPanel`, for example for a "Rows per page" selector.

<!-- eui-story id="navigation-euipagination-euipagination--rows-per-page" label="EuiPagination nested" height="52" -->

For tables, `EuiTablePagination` already combines these. See [Table pagination](/docs/components/table-pagination/).

## Guidelines

### Labels

:::{accessibility} Accessibility recommendation
Give each pagination set a descriptive `aria-label`.
:::

### Lead with filters and search

For any results-style table, provide ways to filter and search first. Pagination works best after the user has reduced thousands of results to hundreds.

### Display total results separately

Always show how many results were returned, and whether that is not all of them. A simple count is enough. A summary above the table or list says what paging can't.

### Indicate indeterminate results

If you can't give a number of results, still say what the current results show. For example, "Showing first 100 results", "Search results maxed at 1000" or "Results fetched at runtime".

Not all users understand how your data API works. They care about the data they see.

### Give users control

A "Rows per page" option is often enough to let users control how much data they see. Keep the choices simple, 2 or 3 options, and show the selector only when there are more rows than the smallest option. For example, if there are 9 rows and the smallest option is 10 rows per page, hide it.

<!-- eui-do id="navigation-euipagination-euipagination--rows-per-page-with-show-all" text="For shorter sets of data, you may want to include a 'Show all' option." height="156" -->

<!-- eui-dont id="navigation-euipagination-euipagination--rows-per-page-too-many-options" text="Overload the user with choices, stick to only 2-3 options." height="220" -->

### Optimize defaults

Most users never change the defaults, so choose good ones and reduce complexity as the number of entries grows. Pick a default "Rows per page" that fits the total. With 1000+ results, don't start at 10 rows. Use 20 or 50.

These are samples of the controls to provide, based on the number of entries:

| Total entries | Rows per page options | Pagination style |
| --- | --- | --- |
| 0 | Use [Empty prompt](/docs/components/empty-prompt/) in place of the table | N/A |
| Less than 50 | Show 10, but allow all | Numbered (few pages) |
| 51 - 100 | 10, 20, all | Numbered |
| 101 - 200 | 10, 20, 50 | Numbered or compressed |
| More than 200 | 20, 50, 100 | Numbered or indeterminate |
| Unknown | Depends on what you expect the total to be | Indeterminate |

If the total is unknown, make a best guess from the context of that table: whether there will most likely be tens or thousands of results. Then decide on 10 or 20 rows by default. The complexity of the data also matters, so treat the table as a sample.

### Preserve the user's state

When you offer pagination, display options and filters, save the user's state in some form, such as `localStorage`. This matters most when the data has links that take the user away from the current view. Going back to find the filters and page reset is frustrating.

### Avoid infinite scrolling

Infinite scrolling loads data as the user scrolls. This is the opposite of saving the user's pagination state, because the position in the list is lost as soon as they leave the page. Increase the rows per page or provide a "Load more" action.

<!-- eui-do id="navigation-euipagination-euipagination--load-more-action" text="Provide a direct action for users to initiate the loading of more data." height="264" -->

<!-- eui-dont id="navigation-euipagination-euipagination--infinite-scroll" text="Use infinite scroll to automatically load more rows of data." height="253" -->

## API

<!-- eui-api definitions="EuiPagination:pagination/pagination,EuiPaginationButton:pagination/pagination_button" -->

## Related guidance

- [Table pagination](/docs/components/table-pagination/)
- [Basic table](/docs/components/basic-table/)
