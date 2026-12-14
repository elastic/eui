---
title: Header
description: 'The top bar of an application, built from a container and section, logo, link and breadcrumb parts.'
docs_path: header
---

# Header

`EuiHeader` is the top bar of an app, for global navigation. Build it from sections, logo, link, breadcrumb and button parts.

<!-- eui-story id="layout-euiheader-euiheader--documentation" label="EuiHeader" height="76" width="768" controls="theme" -->

## Types

Use `position="fixed"` for a header that stays on screen. Fixed headers stack under each other automatically. Stack several headers to separate global concerns. The example below stacks a dark header on top of a default one.

<!-- eui-story id="layout-euiheader-euiheader--documentation-stacked" label="EuiHeader stacked" height="124" -->

Use `theme="dark"` to force a dark header in any color mode. See Guidelines for what it restyles.

## Usage

### Sections

Pass `sections` to `EuiHeader`, or compose `EuiHeaderSection` and `EuiHeaderSectionItem` yourself. Each entry in `sections` has `items` and/or `breadcrumbs` and becomes one section. If you pass both `sections` and `children`, `children` are ignored.

### Buttons and popovers

`EuiHeaderSectionItemButton` extends `EuiButtonEmpty` and fits the header height. Use it to open a popover or flyout, such as a user menu or news feed.

Set `notification` to a node for a badge, or to `true` for a dot. Call `euiAnimate()` on the button's `ref` to animate it.

### Links

`EuiHeaderLinks` holds `EuiHeaderLink` items. It turns into a popover list at the breakpoints in `popoverBreakpoints`.

### Logo and breadcrumbs

`EuiHeaderLogo` is a linked logo sized for the header. `EuiHeaderBreadcrumbs` is `EuiBreadcrumbs` styled for the header.

### Alerts

`EuiHeaderAlert` is a title, text and action block for lists of updates in a popover or flyout.

### Content below fixed headers

Use `var(--euiFixedHeadersOffset)` to offset custom UI below fixed headers. `EuiPageTemplate` and `EuiFlyout` already account for them.

## Guidelines

### Dark theme

`theme="dark"` only restyles `EuiHeaderLogo`, `EuiHeaderLink(s)`, `EuiHeaderSectionItemButton` and `EuiSelectableTemplateSitewide`. Other content may need custom styles.

### Popovers and flyouts

Wrap an `EuiFlyout` opened from the header in an `EuiPortal`. Add `repositionOnScroll` to an `EuiPopover` used in a fixed header.

### Full example

For a full example with `EuiCollapsibleNav`, alerts, user menu and breadcrumbs, see the "Elastic navigation pattern" story in Storybook.

## API

<!-- eui-api definitions="EuiHeader:header/header,EuiHeaderSection:header/header_section/header_section,EuiHeaderSectionItem:header/header_section/header_section_item,EuiHeaderSectionItemButton:header/header_section/header_section_item_button,EuiHeaderLogo:header/header_logo/header_logo,EuiHeaderBreadcrumbs:header/header_breadcrumbs/header_breadcrumbs,EuiHeaderLinks:header/header_links/header_links,EuiHeaderLink:header/header_links/header_link,EuiHeaderAlert:header/header_alert/header_alert" -->

## Related guidance

- [Breadcrumbs](/docs/components/breadcrumbs/)
- [Collapsible nav](/docs/components/collapsible-nav/)
- [Page template](/docs/components/page-template/)
- [Flyout](/docs/components/flyout/)
- [Popover](/docs/components/popover/)
