---
title: Page header
description: 'Consistent header for a page with title, description, tabs, breadcrumbs and actions.'
docs_path: page-header
---

# Page header

`EuiPageHeader` formats the top of a page. Any mix of `pageTitle`, `description`, `tabs` or `children` adjusts the layout.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--documentation" label="EuiPageHeader" height="125" width="768" controls="bottomBorder,description,pageTitle" -->

## Usage

### Placement

Place it anywhere in a page layout. Inside `EuiPageTemplate`, pass its props as `pageHeader`.

### Title and tabs


Without `pageTitle`, `tabs` act as the title. `description` and `children` then sit below the tabs. The example below uses `tabs` without `pageTitle`.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--documentation-tabs" label="EuiPageHeader nested" height="104" -->

`tabs` takes `EuiTab` objects. You manage the selected tab and the page content. `bottomBorder` is enforced when tabs show.

### Actions

`rightSideItems` takes an array of nodes in a flex row. They show in reverse order, so the first item is on the far right. Make at least one `rightSideItems` button primary with `fill`.

On small screens, `responsive="reverse"` shows the right side first.

### Icon and alignment

Use `iconType` for an icon left of the title. Use `alignItems` to set the vertical alignment.

### Breadcrumbs

`breadcrumbs` takes the same config as `EuiBreadcrumbs`. Use it for in-page flows, not app-wide navigation.

### Custom layout

For a custom layout, pass `children` made of `EuiPageHeaderSection`.

## Guidelines

### Breadcrumbs

A single breadcrumb that returns to a listing page is a common pattern.

### Content props

The content props are opinionated and optional. Use `children` when they don't fit.

## API

<!-- eui-api definitions="EuiPageHeader:page/page_header/page_header,EuiPageHeaderContent:page/page_header/page_header_content,EuiPageHeaderSection:page/page_header/page_header_section" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page section](/docs/components/page-section/)
