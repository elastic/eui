---
title: Table pagination
description: 'A rows-per-page selector combined with page navigation, for tables.'
docs_path: table-pagination
---

# Table pagination

`EuiTablePagination` combines a "Rows per page" selector with page navigation. Use it with tables.

<!-- eui-story id="tabular-content-euitable-euitablepagination--documentation" label="EuiTablePagination" height="320" -->

## Usage

- Set `pageCount` and `activePage` as with `EuiPagination`.
- Set `itemsPerPage` to the selected "Rows per page" value. The default is `10`.
- Set `itemsPerPageOptions` to the choices. The default is `[10, 25, 50]`.
- Pass `0` as `itemsPerPage` to show all rows. This hides the pagination.
- Pass `0` in `itemsPerPageOptions` to add a "Show all rows" option.
- Handle `onChangeItemsPerPage` and reset `activePage` to `0`.
- Set `showPerPageOptions` to `false` to hide the "Rows per page" selector.
- Set `aria-controls` to the `id` of the table.

## Guidelines

- Give it an `aria-label`.
- Show the "Rows per page" selector only when there are more rows than the smallest option.
- For shorter lists, add a "Show all rows" option.
- Pick a default that fits the total. For 1000+ results, start at 20 or 50 rows, not 10.
- Save the user's page and page size. Users lose their place when they leave the page.

## API

<!-- eui-api definitions="EuiTablePagination:table/table_pagination/table_pagination" -->

## Related guidance

- [Pagination](/docs/components/pagination/)
- [Basic table](/docs/components/basic-table/)
