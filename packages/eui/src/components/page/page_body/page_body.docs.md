---
title: Page body
description: 'Main content area of a page layout.'
docs_path: page-body
---

# Page body

`EuiPageBody` wraps the main contents of a page inside `EuiPage`.

<!-- eui-story id="layout-euipage-euipagebody--basic" label="EuiPageBody" height="76" controls="panelled,paddingSize" -->

## Usage

Wrap all page contents in `EuiPageBody`, inside `EuiPage`. A sidebar sits next to it as a sibling.

### Panelled

Set `panelled` when the page has a sidebar. This renders an `EuiPanel` and accepts `panelProps`.

### Padding

`paddingSize` adjusts the padding. It defaults to `none`.

### Width

`restrictWidth` sets a max width. `true` uses `1200px`. Pass a number or a CSS length to use your own width.

<!-- eui-story id="layout-euipage-euipagebody--restricted-width" label="EuiPageBody restricted width" height="76" -->

### Element

`component` sets the HTML element. It defaults to `div`.

## Guidelines

### Page configurations

The body color depends on the sidebar and header. See [Page](/docs/components/page/) for the common combinations. Keep the main content in a `plain` colored body or section.

## API

<!-- eui-api definitions="EuiPageBody:page/page_body/page_body" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page sidebar](/docs/components/page-sidebar/)
- [Page section](/docs/components/page-section/)
