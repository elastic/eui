---
title: Page sidebar
description: 'Side column of a page layout.'
docs_path: page-sidebar
---

# Page sidebar

`EuiPageSidebar` is the side column of a page layout. It sits next to `EuiPageBody` inside `EuiPage`.

<!-- eui-story id="layout-euipage-euipagesidebar--documentation" label="EuiPageSidebar" height="112" -->

## Usage

- Set `panelled` on the sibling `EuiPageBody` when you have a sidebar.
- `sticky` adds `position: sticky`. Pass `{ offset }` to account for fixed headers.
- `minWidth` defaults to `248`.
- `responsive` lists the breakpoints where `minWidth` becomes 100%. It defaults to `['xs', 's']`.
- `hasEmbellish` renders a decorative visual in the top left corner.

## API

<!-- eui-api definitions="EuiPageSidebar:page/page_sidebar/page_sidebar" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page body](/docs/components/page-body/)
