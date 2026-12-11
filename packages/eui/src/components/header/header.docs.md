---
title: Header
description: 'The top bar of an application, built from a container and section, logo, link and breadcrumb parts.'
docs_path: header
---

# Header

`EuiHeader` is the container for global navigation at the top of an app. Compose it from section, logo, link, breadcrumb and button parts.

<!-- eui-story id="layout-euiheader-euiheader--documentation" label="EuiHeader" height="76" -->

## Usage

- `EuiHeaderSection` is a left or right flex container. `EuiHeaderSectionItem` wraps one item.
- Or pass `sections` to `EuiHeader`. Each entry has `items` and/or `breadcrumbs`, and becomes one section. If you pass both `sections` and `children`, `children` are ignored.
- `EuiHeaderSectionItemButton` extends `EuiButtonEmpty` and fits the header height. Use it to open popovers or flyouts, such as a user menu or news feed.
- Set `notification` on `EuiHeaderSectionItemButton` to a node for a badge, or `true` for a dot. Call `euiAnimate()` on its `ref` to animate it.
- `EuiHeaderLogo` is a linked logo sized for the header. `EuiHeaderBreadcrumbs` is `EuiBreadcrumbs` styled for the header.
- `EuiHeaderLinks` holds `EuiHeaderLink` items. It turns into a popover list at the breakpoints in `popoverBreakpoints`.
- `EuiHeaderAlert` is a title, text and action block for lists of updates in a popover or flyout.
- Use `position="fixed"` for a header that stays on screen. Fixed headers stack under each other automatically.
- Use `var(--euiFixedHeadersOffset)` to offset custom UI below fixed headers. `EuiPageTemplate` and `EuiFlyout` already account for them.

## Guidelines

- `theme="dark"` only restyles `EuiHeaderLogo`, `EuiHeaderLink(s)`, `EuiHeaderSectionItemButton` and `EuiSelectableTemplateSitewide`. Other content may need custom styles.
- Wrap an `EuiFlyout` opened from the header in an `EuiPortal`.
- Add `repositionOnScroll` to an `EuiPopover` used in a fixed header.
- Stack several headers to separate global concerns.
- For a full example with `EuiCollapsibleNav`, alerts, user menu and breadcrumbs, see the "Elastic navigation pattern" story in Storybook.

## API

<!-- eui-api definitions="EuiHeader:header/header,EuiHeaderSection:header/header_section/header_section,EuiHeaderSectionItem:header/header_section/header_section_item,EuiHeaderSectionItemButton:header/header_section/header_section_item_button,EuiHeaderLogo:header/header_logo/header_logo,EuiHeaderBreadcrumbs:header/header_breadcrumbs/header_breadcrumbs,EuiHeaderLinks:header/header_links/header_links,EuiHeaderLink:header/header_links/header_link,EuiHeaderAlert:header/header_alert/header_alert" -->

## Related guidance

- [Breadcrumbs](/docs/components/breadcrumbs/)
- [Collapsible nav](/docs/components/collapsible-nav/)
- [Page template](/docs/components/page-template/)
- [Flyout](/docs/components/flyout/)
- [Popover](/docs/components/popover/)
