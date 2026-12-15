---
title: Collapsible nav
description: 'A flyout-style navigation pane that can dock beside the page content.'
docs_path: collapsible-nav
---

# Collapsible nav

`EuiCollapsibleNav` is a navigation pane that opens as a flyout. It can dock to the side of the window and push the page content.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--basic" label="EuiCollapsibleNav" height="320" -->

## Types

### Collapsible nav

`EuiCollapsibleNav` is a high-level component that creates a flyout-style navigational pane. It is a custom implementation of [`EuiFlyout`](/docs/components/flyout/). By default it opens as a flyout over the page. Use `isDocked` to keep it visible beside the page content.

### Collapsible nav group

`EuiCollapsibleNavGroup` splits the nav into sections. It adds basic borders and a `background` of `none`, `light` or `dark`. Give a section a heading with `title` and `iconType`, or make it collapsible like an [accordion](/docs/components/accordion/) with `isCollapsible`.

## Usage

### Visibility

The consuming application maintains the visibility. Control it with `isOpen` and `onClose`.

Pass a trigger to `button`. The nav adds `aria-controls`, `aria-expanded` and `aria-pressed` to it.

### Docking

An extra feature of `EuiCollapsibleNav` is the ability to dock the flyout. Set `isDocked` to affix the nav to the window and push the page content by adding padding to the side. Docking applies from the `dockedBreakpoint` up (default `l`).

:::{warning}
Docking is not possible on small screens because it would leave less room for the page content.
:::

When docked, the `button` is hidden. Set `showButtonIfDocked` to keep it. To remember the docked state between visits, store it in your app, for example in `localStorage`.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--docked" label="EuiCollapsibleNav docked" height="68" controls="isDocked,showButtonIfDocked" -->

### Group headings

Use `title` and `iconType` for a group heading. The icon only shows with a `title`. Use `iconSize` and `titleSize` to size them.

Use `background` to shade a group. `dark` sets a dark theme for the group.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--group-headings" label="EuiCollapsibleNavGroup headings" height="197" -->

### Collapsible groups

Set `isCollapsible` to make a group an accordion. It needs a `title`, which is the accordion button. Collapsible groups start open unless `initialIsOpen` is `false`. The example below shows an open and a closed group.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--collapsible-groups" label="EuiCollapsibleNavGroup" height="169" -->

### Groups with lists and other content

A group can contain any children. It works well with `EuiListGroup`, `EuiPinnableListGroup` and simple `EuiText`. The example below shows a few established patterns:

- A dark, collapsible group with an `EuiListGroup` and a full-width button.
- A group with an `EuiPinnableListGroup` of links.
- A group without an arrow (`arrowDisplay="none"`) and an `extraAction` that hides it.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--group-content" label="EuiCollapsibleNavGroup content" height="338" -->

### Full pattern with header and saved pins

The full pattern story puts it all together. It includes an `EuiHeader` with a toggle button that opens an `EuiCollapsibleNav`. The nav holds multiple groups and saves the open, closed and pinned state of each section and item in local storage.

This is just a pattern and should be treated as such. Consuming applications need to create the navigation groups according to their context and save the states as is appropriate to their data store.

[Open the full pattern in Storybook](https://eui.elastic.co/storybook/index.html?path=/story/navigation-euicollapsiblenav-euicollapsiblenav--full-header-pattern)

## Guidelines

### Accessible names

Add an `aria-label` to a list inside a titled group. The group `title` is not used as its accessible name.

## API

<!-- eui-api definitions="EuiCollapsibleNav:collapsible_nav/collapsible_nav,EuiCollapsibleNavGroup:collapsible_nav/collapsible_nav_group/collapsible_nav_group" -->

## Related guidance

- [Flyout](/docs/components/flyout/)
- [Accordion](/docs/components/accordion/)
- [Side nav](/docs/components/side-nav/)
