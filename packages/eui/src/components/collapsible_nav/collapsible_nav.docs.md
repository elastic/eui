---
title: Collapsible nav
description: 'A flyout-style navigation pane that can dock beside the page content.'
docs_path: collapsible-nav
---

# Collapsible nav

`EuiCollapsibleNav` is a navigation pane that opens as a flyout. It can dock to the side of the window and push the page content.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--documentation" label="EuiCollapsibleNav" height="320" -->

## Types

By default the nav opens as a flyout over the page. Use `isDocked` to keep it visible beside the page content.

## Usage

### Visibility

Control visibility in your app with `isOpen` and `onClose`.

Pass a trigger to `button`. The nav adds `aria-controls`, `aria-expanded` and `aria-pressed` to it.

### Docking

Use `isDocked` to keep the nav visible and push the page content. Docking applies from the `dockedBreakpoint` up (default `l`).

:::{warning}
Docking is not possible on small screens because it would leave less room for the page content.
:::

When docked, the `button` is hidden. Set `showButtonIfDocked` to keep it.

### Groups and links

Split the nav into sections with `EuiCollapsibleNavGroup`. Put `EuiListGroup` or `EuiPinnableListGroup` in a group for links.

## Guidelines

### Group headings

Use `title` and `iconType` for a group heading. The icon only shows with a `title`.

Use `background` to shade a group. `dark` sets a dark theme for the group.

### Collapsible groups

Set `isCollapsible` to make a group an accordion. It needs a `title`, which is the accordion button. Collapsible groups start open unless `initialIsOpen` is `false`. The example below shows an open and a closed group.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--documentation-groups" label="EuiCollapsibleNavGroup" height="169" -->

### Accessible names

Add an `aria-label` to a list inside a titled group. The group `title` is not used as its accessible name.

## API

<!-- eui-api definitions="EuiCollapsibleNav:collapsible_nav/collapsible_nav,EuiCollapsibleNavGroup:collapsible_nav/collapsible_nav_group/collapsible_nav_group" -->

## Related guidance

- [Flyout](/docs/components/flyout/)
- [Accordion](/docs/components/accordion/)
- [Side nav](/docs/components/side-nav/)
