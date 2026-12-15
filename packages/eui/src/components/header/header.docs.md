---
title: Header
description: 'The top bar of an application, built from a container and section, logo, link and breadcrumb parts.'
docs_path: header
---

# Header

`EuiHeader` is the top bar of an app, for global navigation. Build it from sections, logo, link, breadcrumb and button parts.

<!-- eui-story id="layout-euiheader-euiheader--basic" label="EuiHeader" height="76" width="768" controls="theme" -->

## Types

The header is made up of many components, with `EuiHeader` as the container. You can configure it manually with these related components:

- `EuiHeaderSection`: left and right containers with flex properties.
- `EuiHeaderSectionItem`: containers for individual header items, as flex items.
- `EuiHeaderSectionItemButton`: a specialized [`EuiButtonEmpty`](/docs/components/button-empty/) styled to fit the height of the header, with additional `notification` props.
- `EuiHeaderLogo`: a linked logo that fits within the header sizing.
- `EuiHeaderBreadcrumbs`: a set of [`EuiBreadcrumbs`](/docs/components/breadcrumbs/) styled to fit inside the header.
- `EuiHeaderLinks` and `EuiHeaderLink`: an inline list of navigational or menu-style links.
- `EuiHeaderAlert`: a title, text and action block for lists of updates in a popover or flyout.

## Usage

### Sections

Pass an array of objects to `sections`. Each object has `items` (children, each wrapped in an `EuiHeaderSectionItem`) and/or `breadcrumbs` (an array of [breadcrumb](/docs/components/breadcrumbs/) objects). Each object becomes one `EuiHeaderSection`. You can also compose `EuiHeaderSection` and `EuiHeaderSectionItem` yourself as children.

If you pass both `sections` and `children`, `children` are ignored, because it is unclear where they should be placed.

### Header links

`EuiHeaderLinks` and `EuiHeaderLink` inline a list of navigational or menu-style links. They suit application-style navigation patterns together with the components above.

`EuiHeaderLinks` is responsive. At the breakpoints in `popoverBreakpoints` (by default `xs` and `s`) it turns the inline list into a popover list opened by an `EuiHeaderSectionItemButton`. Pass your own array of breakpoint names to change them.

Use `popoverBreakpoints="all"` to always show the popover, as in the example.

<!-- eui-story id="layout-euiheader-euiheader--links-in-popover" label="EuiHeaderLinks in a popover" height="220" width="768" -->

### Fixed header

Most apps need a header that does not scroll away with the page. Set `position="fixed"`. Multiple fixed headers stack under each other automatically, with no manual positioning.

`EuiPageTemplate` sets a top padding based on the number of fixed headers on the page. `EuiFlyout` also accounts for fixed headers and sits below them.

For a custom layout, or custom UI that must sit below fixed headers, EUI provides the global CSS variable `var(--euiFixedHeadersOffset)`. Use it anywhere, or override it, to offset the height of all fixed headers.

### Dark theme

Use `theme="dark"` to reverse the colors and make site-wide navigation more prominent. It forces a dark header in any color mode. Use the `theme` control in the example at the top of the page to compare.

Only a limited set of children shift their theme: `EuiHeaderLogo`, `EuiHeaderLink` and `EuiHeaderLinks`, `EuiHeaderSectionItemButton` and `EuiSelectableTemplateSitewide`. Other content may not render correctly without custom styles.

### Header notifications

To tell users about the extra information behind a button, set `notification` on `EuiHeaderSectionItemButton`. Pass a node to render it inside an `EuiBadgeNotification`, or pass `true` for a simple dot. `notificationColor` changes the badge color.

<!-- eui-story id="layout-euiheader-euiheader--notification" label="EuiHeader notification" height="76" width="768" -->

To animate the button, call `euiAnimate()` on the button's `ref`.

### Stacked headers

Stack several headers to separate global navigation concerns. The example stacks a dark header on top of a default one.

<!-- eui-story id="layout-euiheader-euiheader--stacked" label="EuiHeader stacked" height="124" -->

## Guidelines

### Portal content in the header

Use an `EuiHeaderSectionItemButton` to show additional information in a popover or flyout, such as a user profile or a news feed. Use `EuiHeaderAlert` to list updates inside it.

- When you use an `EuiFlyout`, wrap it in an `EuiPortal`.
- When you use an `EuiPopover` with a fixed header, add `repositionOnScroll` to the popover.

### Elastic navigation pattern

The "Elastic navigation pattern" story in Storybook is a fullscreen example with two headers and all the navigation pieces: `EuiCollapsibleNav`, `EuiHeaderAlert`, a user menu, a deployment switcher, a space selector, `EuiHeaderBreadcrumbs` and `EuiHeaderLinks` for app menu items.

It is only a pattern. Consuming apps need to recreate it for their context and save the states in their own data store.

## API

<!-- eui-api definitions="EuiHeader:header/header,EuiHeaderSection:header/header_section/header_section,EuiHeaderSectionItem:header/header_section/header_section_item,EuiHeaderSectionItemButton:header/header_section/header_section_item_button,EuiHeaderLogo:header/header_logo/header_logo,EuiHeaderBreadcrumbs:header/header_breadcrumbs/header_breadcrumbs,EuiHeaderLinks:header/header_links/header_links,EuiHeaderLink:header/header_links/header_link,EuiHeaderAlert:header/header_alert/header_alert" -->

## Related guidance

- [Breadcrumbs](/docs/components/breadcrumbs/)
- [Collapsible nav](/docs/components/collapsible-nav/)
- [Page template](/docs/components/page-template/)
- [Flyout](/docs/components/flyout/)
- [Popover](/docs/components/popover/)
