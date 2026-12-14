---
title: Pagination
description: 'Moves between pages of a custom list of results.'
docs_path: pagination
---

# Pagination

`EuiPagination` moves between pages of a custom list or table. Some components, like `EuiBasicTable`, have pagination built in.

<!-- eui-story id="navigation-euipagination-euipagination--documentation" label="EuiPagination" height="60" width="768" controls="compressed,pageCount" -->

## Types

The default view shows up to 5 page buttons, with shortcuts to the first and last page. Use `compressed` for a small footprint. It shows "X of Y" text and arrow buttons.

For tables, use the pagination that comes with [Basic table](/docs/components/basic-table/). See [Table pagination](/docs/components/table-pagination/).

## Usage

### Page count and active page

Set `pageCount` to the total number of pages. The parent keeps `activePage` (zero-based) and updates it in `onPageClick`.

### Unknown total

Set `pageCount` to `0` when the total is unknown. Only the arrow buttons show. The last page button passes `-1` as `activePage`.

### Responsive view

`responsive` switches to the compressed view on the given breakpoints. The default is `['xs', 's']`. Pass `false` to turn this off.

### Paged content

Set `aria-controls` to the ID of the paged content. The content is focused when the page changes.

## Guidelines

### Labels and results

:::{accessibility}
Give each pagination set a descriptive `aria-label`.
:::

Show the total result count. If the total is unknown, say what is shown, such as "Showing first 100 results".

### Search and filters

Add search and filters first. Pagination works best with hundreds of results, not thousands.

### Rows per page

Offer a "Rows per page" option only when there are more rows than the smallest option. Keep it to 2 or 3 choices.

### Infinite scroll

Avoid infinite scroll. Use a "Load more" action or more rows per page instead.

### Saved state

Save the user's page and page size. Users lose their place when they leave the page.

## API

<!-- eui-api definitions="EuiPagination:pagination/pagination,EuiPaginationButton:pagination/pagination_button" -->

## Related guidance

- [Table pagination](/docs/components/table-pagination/)
- [Basic table](/docs/components/basic-table/)
