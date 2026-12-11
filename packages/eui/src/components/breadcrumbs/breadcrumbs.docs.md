---
title: Breadcrumbs
description: 'A trail of links that shows where the user is in a page-level flow and lets them go back.'
docs_path: breadcrumbs
---

# Breadcrumbs

`EuiBreadcrumbs` lets the user track their progress within a flow and go back out of it. Use it for lower page-level flows. For application-wide navigation, use `EuiHeaderBreadcrumbs`.

<!-- eui-story id="navigation-euibreadcrumbs--documentation" label="EuiBreadcrumbs" height="52" -->

## Usage

- Pass an array of `EuiBreadcrumb` objects as `breadcrumbs`.
- Give each set of breadcrumbs a descriptive `aria-label`.
- Make the last item the current page. It needs no `href`. It gets `aria-current="page"` by default, or set `lastBreadcrumbIsCurrentPage={false}`.
- Use `max` to collapse the middle items into a single popover item.
- Items truncate by default. Set `truncate={false}` for all, or `truncate: true` on one item.
- Breadcrumbs are `responsive` by default. Set `responsive={false}` to keep all visible, or pass an object with the item count per breakpoint.
- Use `popoverContent` on an item to toggle a popover, for example an account switcher. It ignores `href` and `onClick`.
- `popoverContent` can be a render function that receives `closePopover`.
- Use `popoverProps` to customize the popover. State props (`closePopover`, `isOpen`, `button`) are not accepted.
- For popover content, use `EuiContextMenu` or `EuiListGroup`. Use `EuiSelectable` for long lists that need filtering.

## Guidelines

- Pair with `EuiPageHeader`. It has a `breadcrumbs` prop that takes the same items.
- If a view needs breadcrumbs and tabs, follow the `EuiTabs` guidelines.

## API

<!-- eui-api definitions="EuiBreadcrumbs:breadcrumbs/breadcrumbs" -->

## Related guidance

- [Page header](/docs/components/page-header/)
- [Tabs](/docs/components/tabs/)
