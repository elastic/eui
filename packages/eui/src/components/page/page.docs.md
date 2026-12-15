---
title: Page
description: 'Flex wrapper for a page layout.'
docs_path: page
---

# Page

Page layouts are modular and fit together in a precise manner, though certain parts can also be added or removed as needed. EUI provides the individual page components and an over-arching [page template](/docs/components/page-template/) for creating pre-defined layouts.

`EuiPage` is a flex wrapper that holds the sidebar and body of a page layout.

<!-- eui-story id="layout-euipage-euipage--basic" label="EuiPage" height="132" controls="direction,paddingSize" -->

## Types

The page is built from these components:

- `EuiPage` is the flex wrapper.
- [Page sidebar](/docs/components/page-sidebar/) is the side column. It decides how the rest of the page is laid out.
- [Page body](/docs/components/page-body/) holds the main contents.
- [Page section](/docs/components/page-section/) is a stackable panel inside the body.
- [Page header](/docs/components/page-header/) formats the top of the page.

:::{note}
These pages describe the individual components. For full page layouts, use [`EuiPageTemplate`](/docs/components/page-template/) and use this page to modify the props of each part of the template.
:::

## Usage

### Height

`EuiPage` automatically grows to fill the height of a flex container. Set `grow={false}` to stop that.

<!-- eui-story id="layout-euipage-euipage--no-grow" label="EuiPage height" height="268" width="768" controls="grow" -->

### Direction

Set the flex `direction`. Use `column` when the page has no sidebar.

### Width

`restrictWidth` sets a max width and centers the page when it reaches that value. `true` uses `1200px`.

<!-- eui-story id="layout-euipage-euipage--restricted-width" label="EuiPage width" height="92" width="768" -->

### Children

Wrap all page contents in `EuiPageBody`. Add `EuiPageSidebar` as a sibling of the body, and set `panelled` on the body when you have a sidebar. The example below shows this layout.

<!-- eui-story id="layout-euipage-euipage--with-sidebar" label="EuiPage nested" height="164" -->

## Guidelines

### Page configurations

When you piece the page components together, the state of your application decides how to configure each one. Keep the main content in a `plain` colored body or section.

When `EuiEmptyPrompt` replaces the main content, use a panel color opposite to the section color. These are the common configurations:

| Sidebar | Header | Body | Section | Empty prompt |
| --- | --- | --- | --- | --- |
| Yes | None | `plain` (panelled) | `color="plain"`, `bottomBorder` | `color="subdued"` |
| No | Yes | `transparent` (not panelled) | `color="plain"`, `bottomBorder="extended"` | `color="subdued"` |
| No | No | `transparent` (not panelled) | `color="plain"`, `bottomBorder="extended"` | `color="plain"` |

### Configuration example

The example below is the first row of the table: a sidebar, a panelled body, a section with a header and bottom border, and an empty prompt in a `plain` section.

<!-- eui-story id="layout-euipage-euipage--configuration" label="EuiPage nested" height="301" -->

:::{tip}
`EuiPageTemplate` can handle all these configurations for you. See the [page template](/docs/components/page-template/).
:::

## API

<!-- eui-api definitions="EuiPage:page/page" -->

## Related guidance

- [Page body](/docs/components/page-body/)
- [Page sidebar](/docs/components/page-sidebar/)
- [Page section](/docs/components/page-section/)
- [Page header](/docs/components/page-header/)
- [Empty prompt](/docs/components/empty-prompt/)
