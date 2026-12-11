---
title: Collapsible nav
description: 'A flyout-style navigation pane that can dock beside the page content.'
docs_path: collapsible-nav
---

# Collapsible nav

`EuiCollapsibleNav` is a navigation pane that opens as a flyout. It can dock to the side of the window and push the page content.

<!-- eui-story id="navigation-euicollapsiblenav-euicollapsiblenav--documentation" label="EuiCollapsibleNav" height="320" -->

## Usage

- Control visibility in your app with `isOpen` and `onClose`.
- Pass a trigger to `button`. The nav adds `aria-controls`, `aria-expanded` and `aria-pressed` to it.
- Use `isDocked` to keep the nav visible and push the page content. Docking applies from the `dockedBreakpoint` up (default `l`).
- When docked, the `button` is hidden. Set `showButtonIfDocked` to keep it.
- Split the nav into sections with `EuiCollapsibleNavGroup`.
- Put `EuiListGroup` or `EuiPinnableListGroup` in a group for links.

## Guidelines

- Use `title` and `iconType` for a group heading. The icon only shows with a `title`.
- Use `background` to shade a group. `dark` sets a dark theme for the group.
- Set `isCollapsible` to make a group an accordion. It needs a `title`, which is the accordion button.
- Collapsible groups start open unless `initialIsOpen` is `false`.
- Add an `aria-label` to a list inside a titled group. The group `title` is not used as its accessible name.

## API

<!-- eui-api definitions="EuiCollapsibleNav:collapsible_nav/collapsible_nav,EuiCollapsibleNavGroup:collapsible_nav/collapsible_nav_group/collapsible_nav_group" -->

## Related guidance

- [Flyout](/docs/components/flyout/)
- [Accordion](/docs/components/accordion/)
- [Side nav](/docs/components/side-nav/)
