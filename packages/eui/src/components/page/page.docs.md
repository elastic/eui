---
title: Page
description: 'Flex wrapper for a page layout.'
docs_path: page
---

# Page

`EuiPage` is a flex wrapper that holds the sidebar and body of a page layout.

<!-- eui-story id="layout-euipage-euipage--documentation" label="EuiPage" height="132" controls="direction,paddingSize" -->

## Types

:::{tip}
`EuiPageTemplate` builds these configurations for you. See the [page template](/docs/components/page-template/).
:::

## Usage

### Height

`EuiPage` grows to fill the height of a flex container. Set `grow={false}` to stop that.

### Width

`restrictWidth` sets a max width and centers the page. `true` uses `1200px`.

### Children

Wrap page contents in `EuiPageBody`. Add `EuiPageSidebar` as a sibling of the body. The example below shows this layout.

<!-- eui-story id="layout-euipage-euipage--documentation-sidebar" label="EuiPage nested" height="164" -->

## Guidelines

### Colors

Keep the main content in a `plain` colored body or section.

When `EuiEmptyPrompt` replaces the main content, use a panel color opposite to the section color.

## API

<!-- eui-api definitions="EuiPage:page/page" -->

## Related guidance

- [Page body](/docs/components/page-body/)
- [Page sidebar](/docs/components/page-sidebar/)
- [Page section](/docs/components/page-section/)
- [Page header](/docs/components/page-header/)
- [Empty prompt](/docs/components/empty-prompt/)
