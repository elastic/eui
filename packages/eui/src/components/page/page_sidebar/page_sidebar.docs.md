---
title: Page sidebar
description: 'Side column of a page layout.'
docs_path: page-sidebar
---

# Page sidebar

`EuiPageSidebar` is the side column of a page layout. It sits next to `EuiPageBody` inside `EuiPage`.

<!-- eui-story id="layout-euipage-euipagesidebar--documentation" label="EuiPageSidebar" height="64" width="768" controls="hasEmbellish,paddingSize" -->

## Usage

### Panelled body

Set `panelled` on the sibling `EuiPageBody` when you have a sidebar.

<!-- eui-story id="layout-euipage-euipagesidebar--documentation-panelled" label="EuiPageSidebar nested" height="80" -->

### Sticky

`sticky` adds `position: sticky`. Pass `{ offset }` to account for fixed headers.

### Width

`minWidth` defaults to `248`. `responsive` lists the breakpoints where `minWidth` becomes 100%. It defaults to `['xs', 's']`.

## API

<!-- eui-api definitions="EuiPageSidebar:page/page_sidebar/page_sidebar" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page body](/docs/components/page-body/)
