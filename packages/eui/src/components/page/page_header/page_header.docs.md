---
title: Page header
description: 'Consistent header for a page with title, description, tabs, breadcrumbs and actions.'
docs_path: page-header
---

# Page header

`EuiPageHeader` formats the top of a page. Any mix of `pageTitle`, `description`, `tabs` or `children` adjusts the layout.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--documentation" label="EuiPageHeader" height="189" -->

## Usage

- Place it anywhere in a page layout. Inside `EuiPageTemplate`, pass its props as `pageHeader`.
- `rightSideItems` takes an array of nodes in a flex row. They show in reverse order, so the first item is on the far right.
- Make at least one `rightSideItems` button primary with `fill`.
- Use `iconType` for an icon left of the title, `alignItems` for vertical alignment and `responsive="reverse"` to show the right side first on small screens.
- `tabs` takes `EuiTab` objects. You manage the selected tab and the page content. `bottomBorder` is enforced when tabs show.
- Without `pageTitle`, `tabs` act as the title. `description` and `children` then sit below the tabs.
- `breadcrumbs` takes the same config as `EuiBreadcrumbs`. Use it for in-page flows, not app-wide navigation.
- For a custom layout, pass `children` made of `EuiPageHeaderSection`.

## Guidelines

- A single breadcrumb that returns to a listing page is a common pattern.
- The content props are opinionated and optional. Use `children` when they don't fit.

## API

<!-- eui-api definitions="EuiPageHeader:page/page_header/page_header,EuiPageHeaderContent:page/page_header/page_header_content,EuiPageHeaderSection:page/page_header/page_header_section" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page section](/docs/components/page-section/)
