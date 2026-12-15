---
title: Page template
description: 'Page layout with a sidebar, headers, sections, bottom bar and empty prompt.'
docs_path: page-template
---

# Page template

`EuiPageTemplate` builds common page layouts. It places its child parts for you and shares settings like `paddingSize` and `restrictWidth`.

<!-- eui-story id="templates-euipagetemplate--basic" label="EuiPageTemplate" height="460" controls="restrictWidth" -->

## Types

`EuiPageTemplate` is a namespaced component. Each child part extends a component of its own, so it accepts that component's props. The template is opinionated, but you can still customize each part directly on its instance.

- `EuiPageTemplate.Sidebar` extends [`EuiPageSidebar`](/docs/components/page-sidebar/)
- `EuiPageTemplate.Header` extends [`EuiPageHeader`](/docs/components/page-header/)
- `EuiPageTemplate.Section` extends [`EuiPageSection`](/docs/components/page-section/)
- `EuiPageTemplate.BottomBar` extends [`EuiBottomBar`](/docs/components/bottom-bar/)
- `EuiPageTemplate.EmptyPrompt` extends [`EuiEmptyPrompt`](/docs/components/empty-prompt/)

## Usage

### Simple page with header and sections

Wrap every template in `EuiPageTemplate`. It holds shared settings like `paddingSize`, `bottomBorder`, `restrictWidth` and `panelled`. It then checks each direct child. When a child is one of the parts above, the template places it and sets its props from the full configuration of children.

Apart from `.Sidebar` and `.BottomBar`, the stacking order of the page contents is the order you pass them in. Set a prop directly on a child to override the shared one.

:::{tip}
If you use fixed [headers](/docs/components/header/), the template adds top padding for them, based on the total height of the page headers. Pass `offset` to set it yourself. Use `0` to skip it.
:::

### Providing a sidebar

Pass an `EuiPageTemplate.Sidebar` with your side navigation or other sidebar content. The template adjusts the layout when it is there.

<!-- eui-story id="templates-euipagetemplate--sidebar" label="EuiPageTemplate nested" height="740" -->

`panelled` defaults to `true` when there is a sidebar. Pass `sticky` to `EuiPageTemplate.Sidebar` to make it stick to the top of the window and scroll on its own. Fixed headers are accounted for.

:::{warning} Sidebars must be direct children
`EuiPageTemplate.Sidebar` must be a direct child of `EuiPageTemplate`, declared in the same component. The template clones the sidebar to adjust its own configuration, and it can only do that for direct children. Don't wrap it in another component.
:::

### Borders

`bottomBorder` defaults to `true` with a sidebar. Without a sidebar, it defaults to `'extended'`. When a sidebar and `restrictWidth` are both set, keep `bottomBorder={true}`. You can still pass `bottomBorder="extended"` to a single section to extend it.

<!-- eui-story id="templates-euipagetemplate--bottom-border" label="EuiPageTemplate bottom border" height="460" controls="bottomBorder" -->

### Showing a bottom bar

A bottom bar can be hard to place when the page has a sidebar. `EuiPageTemplate.BottomBar` handles this. It sticks to the bottom of the page body and stays within its bounds, so it never covers the sidebar at any screen size, and you don't need to leave room for it in the body. Its content follows the `restrictWidth` value, so it stays aligned with the rest of the page.

:::{warning}
For proper alignment when the content is short, at least one `EuiPageTemplate.Section` must have `grow` set.
:::

### Empty states

Use `EuiPageTemplate.EmptyPrompt` when the page has no content yet or needs setup. It centers the prompt vertically and horizontally. The panel color of the prompt depends on the other settings. Pass `color` to set it.

<!-- eui-story id="templates-euipagetemplate--empty-prompt" label="EuiPageTemplate nested" height="460" -->

## Guidelines

For when to center content, empty and error states, and converting from older layouts, see the [page template guidelines](/docs/patterns/page-template/).

## API

<!-- eui-api definitions="EuiPageTemplate:page_template/page_template" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page header](/docs/components/page-header/)
- [Page section](/docs/components/page-section/)
- [Page sidebar](/docs/components/page-sidebar/)
- [Bottom bar](/docs/components/bottom-bar/)
- [Empty prompt](/docs/components/empty-prompt/)
- [Page template guidelines](/docs/patterns/page-template/)
