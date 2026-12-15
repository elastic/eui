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

### Converting from legacy layouts

Use the namespaced parts, such as `EuiPageTemplate.Header`, as much as possible. This makes top level props propagate and keeps alignment through the stacking order. Use the non-namespaced versions, such as `EuiPageSection`, only when you deliberately don't want the props to be inherited.

<!-- eui-do image="/img/guidelines/page-template/do_1.png" alt="Good example of Canvas using template components" text="Use EuiPageTemplate with incorporated EuiPageTemplate.Header and EuiPageTemplate.Section" -->
<!-- eui-dont image="/img/guidelines/page-template/dont_1.png" alt="Bad example of Canvas using old components" text="Using plain EuiPage components for wrapping entire page layouts is very manual and no longer matches the template." -->

### When to center content

Whether or not the page has side navigation, any empty, loading or error state that takes up the whole page should be centered vertically and horizontally. Use `alignment="center"` on the page section. Most empty states can use `EuiPageTemplate.EmptyPrompt`, which centers the content for you.

<!-- eui-do image="/img/guidelines/page-template/do_2.png" alt="Good example of CCR showing centered content in a panel" text="Use fully centered alignment for empty states even when using tabs." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_2.png" alt="Bad example of CCR showing only horizontally centered content" text="Horizontally centered only content will mismatch the basic template." -->

<!-- eui-do image="/img/guidelines/page-template/do_3.png" alt="Good example of Dashboards showing just centered content in a panel" text="Utilize the empty prompt component for fully empty pages and hide the page header." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_3.png" alt="Bad example of Dashboards showing centered content with duplicate information from the page header" text="Duplicate content between page header and empty state contents isn't helpful." -->

### Empty pages

#### When the whole page is empty

Use `EuiPageTemplate.EmptyPrompt` to replace the whole page.

<!-- eui-do image="/img/guidelines/page-template/do_3.png" alt="Good example of Dashboards showing just centered content in a panel" text="Utilize the empty state component which automatically adds panelling and centering." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_4.png" alt="Bad example of Dashboards showing basic empty state sentence" text="Just replacing page content with a simple sentence creates incorrect hierarchy." -->

<!-- eui-do image="/img/guidelines/page-template/do_3.png" alt="Good example of Dashboards showing just centered content in a panel" text="Utilize the empty state component with a specific call to action." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_5.png" alt="Bad example of Dashboards showing centered content but with only a sentence and no actions" text="Ambiguous empty state messages without any actions are not helpful." -->

#### Empty state due to insufficient permissions

Say that permissions are the reason for the empty state. If possible, link to an admin contact.

<!-- eui-do image="/img/guidelines/page-template/do_6.png" alt="Good example of read-only Dashboards showing empty state with insufficient permissions explanations and action" text="Provide more explanation within the empty state." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_6.png" alt="Bad example of read-only Dashboards showing basic empty state sentence" text="Ambiguous empty states without any actions can feel like an error." -->

#### Empty page content that still needs the page header

If necessary, use `EuiPageTemplate.EmptyPrompt` alongside `EuiPageTemplate.Header`. Remove any UI that can't be used while the page is empty.

<!-- eui-do image="/img/guidelines/page-template/do_7.png" alt="Good example of Canvas listing page with default contents replaced with single empty prompt and call to action" text="Hide unusable elements and utilize the empty state with one or more specific calls to action." -->
<!-- eui-dont image="/img/guidelines/page-template/do_1.png" alt="Bad example of Canvas listing page with empty table and visible controls" text="Empty tables with filters that won't find any results and duplicate actions are not necessary." -->

<!-- eui-do image="/img/guidelines/page-template/do_8.png" alt="Good example of Categories using just a simple empty state" text="Use only the empty prompt with explanations and a call to action." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_8.png" alt="Bad example of Categories duplicating the category labelling in page header and empty state" text="Page headers are not as necessary when the same labelling is used throughout other parts of the page." -->

### Error and loading states

#### When loading the content

If the entire page renders as an empty or error state after loading, make the loading state an entire page too.

<!-- eui-do image="/img/guidelines/page-template/do_9.png" alt="Good example of loading state ending in an error state using centered empty prompt for both" text="Use the empty prompt as a loading state followed by an empty prompt styled as a error/empty state (or loaded content)." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_9.png" alt="Bad example of loading state not using empty prompt ending in an error state changes the whole page contents" text="Temporarily showing content like the page headers when loading then removing those elements on error is jarring." -->

#### Callouts versus empty prompts

Use one `EuiPageTemplate.EmptyPrompt` when the whole page is empty or in error. Never use empty prompts to stack several errors on the same page.

<!-- eui-do image="/img/guidelines/page-template/do_10.png" alt="Good example of Edit page with errors and warnings as callouts" text="Use the EuiCallOut components for stacking error messages alongside content." -->
<!-- eui-dont image="/img/guidelines/page-template/dont_10.png" alt="Bad example of Edit page with stacked empty prompts and hardly any content visible" text="Multiple large empty prompts pushes the main content out of view and, without actions, harms UX." -->

#### Tabbed content

Treat the content under tabs as full page content. If it is the only content of the tab, use empty prompts for empty, loading and error states. The context of the state decides whether an empty prompt or a callout is appropriate.

<!-- eui-do image="/img/guidelines/page-template/do_11a.png" alt="Good example of Index management with empty prompt showing privileges error" text="If the error blocks all interactions of the tabbed content, a centered empty prompt may be warranted." -->
<!-- eui-do image="/img/guidelines/page-template/do_11b.png" alt="Good example of Index management with callout showing simple API error" text="If the error is not detrimental or blocking lots of user interaction, a simple callout may suffice. Though this example could also be an empty prompt." -->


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
