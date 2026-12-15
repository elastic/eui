---
title: Breadcrumbs
description: 'A trail of links that shows where the user is in a page-level flow and lets them go back.'
docs_path: breadcrumbs
---

# Breadcrumbs

`EuiBreadcrumbs` lets the user track their progress within and back out of a UX flow. It works well in combination with [`EuiPageHeader`](/docs/components/page-header/).

Breadcrumbs are meant for lower page-level flows. For application-wide navigation, use `EuiHeaderBreadcrumbs` (see [Header](/docs/components/header/)).

<!-- eui-story id="navigation-euibreadcrumbs--basic" label="EuiBreadcrumbs" height="52" width="768" controls="type" -->

## Types

`type` sets the appearance. `page` is the default. `application` is for application-wide navigation and should appear only once per page, for example in `EuiHeader`.

## Usage

### Items

`EuiBreadcrumbs` requires an array of `EuiBreadcrumb` objects as `breadcrumbs`. It handles truncation, including middle-truncation when there are many items, and mobile responsiveness.

Each item accepts an `href`. We recommend that the last item represents the current page, so it needs no link. It gets `aria-current="page"` by default. Set `lastBreadcrumbIsCurrentPage={false}` to turn that off.

### Limit the number of breadcrumbs

Use `max` to collapse breadcrumbs beyond a certain number. The center breadcrumbs collapse into a single item, and the user can navigate them from within a popover. `max` defaults to `5`. Pass `0` or `null` to show all breadcrumbs.

<!-- eui-story id="navigation-euibreadcrumbs--max-items" label="EuiBreadcrumbs max" height="52" width="768" controls="max" -->

### Truncate each breadcrumb

By default `EuiBreadcrumbs` truncates the full set. It forces the items onto a single line and sets a max width on all items except the last. Turn this off with `truncate={false}`.

You can also force truncation on a single item by adding `truncate: true` to the item object.

The example below shows long labels truncated.

<!-- eui-story id="navigation-euibreadcrumbs--truncation" label="EuiBreadcrumbs nested" height="52" width="768" -->

### Responsive

`EuiBreadcrumbs` is `responsive` by default and collapses breadcrumbs on narrower screens. Setting `responsive={false}` keeps all breadcrumbs visible at every screen size.

You can also change the number of breadcrumbs shown per breakpoint by passing a custom responsive object. The default is `{ xs: 1, s: 2, m: 4 }`. The example below renders at a small width.

<!-- eui-story id="navigation-euibreadcrumbs--responsive" label="EuiBreadcrumbs responsive" height="52" width="400" -->

### Popover content

Use `popoverContent` on an item for a breadcrumb that toggles a popover, for example an account switcher. `EuiBreadcrumbs` renders the popover indicator and applies popover accessibility best practices for you.

For the popover options, we recommend components such as `EuiContextMenu` or `EuiListGroup`. Use `EuiSelectable` if you have many items that need filtering.

Pass `popoverProps` with almost any prop that `EuiPopover` accepts, such as `panelPaddingSize` or `anchorPosition`. Props that affect popover state (`closePopover`, `isOpen` and `button`) are not accepted. `EuiBreadcrumbs` controls them.

To close the popover from within its content, make `popoverContent` a render function. It receives a `closePopover` callback. The example below closes the popover from its content.

:::{warning}
A breadcrumb with a popover ignores any `href` or `onClick`. Its only interaction is the popover toggle.
:::

<!-- eui-story id="navigation-euibreadcrumbs--with-popover" label="EuiBreadcrumbs popover nested" height="360" width="768" -->

## Guidelines

### Accessibility

:::{accessibility} Accessibility recommendation
Provide a descriptive `aria-label` for each set of breadcrumbs.
:::

### Page header

Pair breadcrumbs with `EuiPageHeader`. It has a `breadcrumbs` prop that takes the same items.

### Tabs

If your application needs breadcrumbs and tabs in the same view, follow the [`EuiTabs` guidelines](/docs/components/tabs/).

## API

<!-- eui-api definitions="EuiBreadcrumbs:breadcrumbs/breadcrumbs,EuiBreadcrumbProps:breadcrumbs/types" -->

## Related guidance

- [Page header](/docs/components/page-header/)
- [Tabs](/docs/components/tabs/)
