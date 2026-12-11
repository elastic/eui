---
title: Pagination
description: 'Moves between pages of a custom list of results.'
docs_path: pagination
---

# Pagination

`EuiPagination` moves between pages of a custom list or table. Some components, like `EuiBasicTable`, have pagination built in.

<!-- eui-story id="navigation-euipagination-euipagination--documentation" label="EuiPagination" height="52" -->

## Usage

- Set `pageCount` to the total number of pages. It shows up to 5 pages, with shortcuts to the first and last page.
- The parent keeps `activePage` (zero-based) and updates it in `onPageClick`.
- Set `pageCount` to `0` when the total is unknown. Only the arrow buttons show. The last page button passes `-1` as `activePage`.
- Use `compressed` for a small footprint. It shows "X of Y" text and arrow buttons.
- `responsive` switches to the compressed view on the given breakpoints. The default is `['xs', 's']`. Pass `false` to turn it off.
- Set `aria-controls` to the ID of the paged content. The content is focused on page change.

## Guidelines

- Give each pagination set a descriptive `aria-label`.
- Add search and filters first. Pagination works best with hundreds of results, not thousands.
- Show the total result count. If the total is unknown, say what is shown, such as "Showing first 100 results".
- Offer a "Rows per page" option only when there are more rows than the smallest option. Keep it to 2 or 3 choices.
- Save the user's page and page size. Users lose their place when they leave the page.
- Avoid infinite scroll. Use a "Load more" action or more rows per page instead.

## API

<!-- eui-api definitions="EuiPagination:pagination/pagination,EuiPaginationButton:pagination/pagination_button" -->

## Related guidance

- [Table pagination](/docs/components/table-pagination/)
- [Basic table](/docs/components/basic-table/)
