---
title: Side nav
description: 'A responsive menu for moving between sections and nested pages of an app.'
docs_path: side-nav
---

# Side nav

`EuiSideNav` is a menu that sits on the side of a page layout. It fills the width of its container.

:::{note}
On small screens it becomes an accordion behind a toggle button.
:::

<!-- eui-story id="navigation-euisidenav--documentation" label="EuiSideNav" height="220" width="768" controls="heading" -->

## Usage

### Items

Pass the menu as an `items` array. Each item needs an `id` and a `name`. Add `items` to an item to nest it.

Use `href` for a link and `onClick` for an action. Root items are always open. A nested item with children, and no `onClick` or `href`, opens and closes like an accordion.

### Current page

Set `isSelected` on the current item. Its parent items open. Set `forceOpen` to keep an item's children open.

### Emphasis

Set `emphasize` on a section, such as a user-created object. The example below sets it on the side nav.

:::{note} Extra style needed
The background extends past the component's bounds. Add `overflow: hidden` to the container to stop it at its bounds.
:::

<!-- eui-story id="navigation-euisidenav--documentation-emphasis" label="EuiSideNav emphasis" height="204" width="768" -->

## Guidelines

### Heading and mobile toggle

Add a `heading`. It renders an `h2` inside the `nav` landmark. Use `headingProps.element` to change the tag.

:::{note}
The heading is the default label for the mobile toggle. Use `mobileTitle` for a different label.
:::

To hide the heading visually, set `headingProps.screenReaderOnly`. The mobile toggle then has no visible text and is labelled "Toggle navigation".

### Mobile menu

Control the mobile menu with both `toggleOpenOnMobile` and `isOpenOnMobile`.

### Root items

Use root items either as links or as labels. Mixing both confuses users.

## API

<!-- eui-api definitions="EuiSideNav:side_nav/side_nav" -->

## Related guidance

- [Collapsible nav](/docs/components/collapsible-nav/)
- [Tree view](/docs/components/tree-view/)
