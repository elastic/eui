---
title: Page template
description: 'Page layout with a sidebar, headers, sections, bottom bar and empty prompt.'
docs_path: page-template
---

# Page template

`EuiPageTemplate` builds common page layouts. It places its child parts for you and shares settings like `paddingSize` and `restrictWidth`.

<!-- eui-story id="templates-euipagetemplate--documentation" label="EuiPageTemplate" height="460" controls="restrictWidth" -->

## Usage

### Parts

Set shared settings on `EuiPageTemplate`. Use its child components for each part of the page:

- `EuiPageTemplate.Sidebar`
- `EuiPageTemplate.Header`
- `EuiPageTemplate.Section`
- `EuiPageTemplate.BottomBar`
- `EuiPageTemplate.EmptyPrompt`

Each child gets the shared props. Set a prop on a child to override it.

### Layout

The sidebar sits beside the page content. The bottom bar stays at the bottom of the page body. Other children stack in the order you pass them.

<!-- eui-story id="templates-euipagetemplate--documentation-sidebar" label="EuiPageTemplate nested" height="530" -->

`panelled` defaults to `true` when there is a sidebar.

:::{warning} Sidebars must be direct children
`EuiPageTemplate.Sidebar` must be a direct child of `EuiPageTemplate`. The template only finds a sidebar that is a direct child, so don't wrap it in another component.
:::

### Sidebar

Pass `sticky` to `EuiPageTemplate.Sidebar` to make it stick to the top of the window.

### Borders

`bottomBorder` defaults to `true` with a sidebar. Without a sidebar, it defaults to `'extended'`.

### Fixed headers

:::{tip}
If you use fixed headers, the page adds top padding for them. Pass `offset` to set it yourself. Use `0` to skip it.
:::

### Empty states

Use `EuiPageTemplate.EmptyPrompt` for empty or setup states. It centers the prompt vertically and horizontally. Pass `color` to change its panel color.

<!-- eui-story id="templates-euipagetemplate--documentation-empty-prompt" label="EuiPageTemplate nested" height="460" -->

## Guidelines

### Alignment

:::{warning}
Keep at least one `EuiPageTemplate.Section` with `grow` set. This keeps the bottom bar aligned when content is short.
:::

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
