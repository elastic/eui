---
title: Page header
description: 'Consistent header for a page with title, description, tabs, breadcrumbs and actions.'
docs_path: page-header
---

# Page header

`EuiPageHeader` formats the top of a page. Any mix of `pageTitle`, `description`, `tabs` or `children` adjusts the layout.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--basic" label="EuiPageHeader" height="125" width="768" controls="bottomBorder,description,pageTitle" -->

## Usage

### Placement

`EuiPageHeader` can be placed anywhere within your page layout. We recommend using it within [`EuiPageTemplate`](/docs/components/page-template/) by passing its configuration props as the `pageHeader` prop.

### Content props

`EuiPageHeader` provides props for opinionated, consistent formatting of your header. Any combination of `pageTitle`, `description`, `tabs` or `children` adjusts the layout as needed.

### Actions

`rightSideItems` takes an array of nodes that lay out in a flex row. It is commonly used for multiple buttons, usually up to 3, of which at least one should be primary (`fill`). The items show in reverse order, so the first and primary item is on the far right.

### Icon, alignment and responsive order

Use `iconType` to place an icon left of the title. Use `alignItems` to adjust the vertical alignment of the two sides. On small screens, `responsive="reverse"` shows the right side first. `responsive={false}` stops the sides from stacking.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--with-icon" label="EuiPageHeader with icon" height="165" width="768" controls="alignItems" -->

### Tabs in the page header

Pass `tabs` as an array of [`EuiTab`](/docs/components/tabs/) objects, with the tab content in the `label` key. When tabs show, `bottomBorder` is enforced to separate the header from the content. You still manage the page content and the selected tab in your own code.

When you pass `tabs` without a `pageTitle`, `EuiPageHeader` promotes the tabs as if they were the page title. Any `description` or `children` then sit below the tabs and should describe the selected tab. The example below uses `tabs` without `pageTitle`.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--with-tabs" label="EuiPageHeader nested" height="104" -->

### Breadcrumbs in the page header

[Breadcrumbs](/docs/components/breadcrumbs/) are useful for tracking in-page flows that are not part of the entire application architecture. `breadcrumbs` accepts the same configuration as `EuiBreadcrumbs.breadcrumbs`. Use `breadcrumbProps` to pass other props, like `aria-label`, to the breadcrumbs.

A common pattern is a single breadcrumb that returns users to the listing page they came from.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--with-breadcrumbs" label="EuiPageHeader nested" height="132" -->

### Customizing the page header

The content props push content into established Elastic page layout patterns. They are completely optional and, by design, inflexible. If you need a layout that does not match these patterns, pass `children` made of `EuiPageHeaderSection`.

<!-- eui-story id="layout-euipage-euipageheader-euipageheader--custom-sections" label="EuiPageHeader custom sections" height="120" width="768" -->

## API

<!-- eui-api definitions="EuiPageHeader:page/page_header/page_header,EuiPageHeaderContent:page/page_header/page_header_content,EuiPageHeaderSection:page/page_header/page_header_section" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page section](/docs/components/page-section/)
