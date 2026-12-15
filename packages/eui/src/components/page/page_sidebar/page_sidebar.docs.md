---
title: Page sidebar
description: 'Side column of a page layout.'
docs_path: page-sidebar
---

# Page sidebar

`EuiPageSidebar` is the side column of a page layout. It sits next to `EuiPageBody` inside `EuiPage`.

<!-- eui-story id="layout-euipage-euipagesidebar--basic" label="EuiPageSidebar" height="64" width="768" controls="hasEmbellish,paddingSize" -->

## Usage

### Sidebar and body

`EuiPageSidebar` has few settings of its own, but it decides how the rest of the page is laid out. Put it next to `EuiPageBody` inside `EuiPage`, and wrap all the other page contents in the body. Set `panelled` on the body when you have a sidebar.

<!-- eui-story id="layout-euipage-euipagesidebar--panelled" label="EuiPageSidebar nested" height="80" -->

### Padding

`paddingSize` adjusts the padding. It defaults to `none`. Use the same size in all similar usages across your app.

### Embellish

`hasEmbellish` adds a small decorative shape in the top left corner of the sidebar.

### Sticky

`sticky` adds `position: sticky`, so the sidebar stays in view and scrolls on its own when the page is long. Pass `{ offset }` with the total height of any fixed elements, like fixed headers, so the sidebar sits below them. Without an `offset`, the sidebar uses the fixed headers offset set by `EuiHeader`.

<!-- eui-story id="layout-euipage-euipagesidebar--sticky" label="EuiPageSidebar sticky" width="768" height="240" -->

### Width

`minWidth` keeps the sidebar from shrinking and defaults to `248`. Take `paddingSize` into account when you set it. `responsive` lists the breakpoints where `minWidth` becomes 100%. It defaults to `['xs', 's']`.

<!-- eui-story id="layout-euipage-euipagesidebar--min-width" label="EuiPageSidebar width" width="768" height="64" controls="minWidth" -->

## Guidelines

### Page configurations

The sidebar changes which colors the other page parts need. See [Page](/docs/components/page/) for the combinations of sidebar, header, body, section and empty prompt. `EuiPageTemplate` applies them for you, see [Page template](/docs/components/page-template/).

## API

<!-- eui-api definitions="EuiPageSidebar:page/page_sidebar/page_sidebar" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page body](/docs/components/page-body/)
- [Page template](/docs/components/page-template/)
