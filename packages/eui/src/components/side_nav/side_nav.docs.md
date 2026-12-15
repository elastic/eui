---
title: Side nav
description: 'A responsive menu for moving between sections and nested pages of an app.'
docs_path: side-nav
---

# Side nav

`EuiSideNav` is a responsive menu system that usually sits on the left side of a page layout. It expands to the width of its container.

:::{note} The responsive behavior converts the list into an accordion style component with a mobile only button.
Pass a node to `mobileTitle` to label the mobile button, or add a `heading`, which is the default title.
:::

<!-- eui-story id="navigation-euisidenav--basic" label="EuiSideNav" height="220" width="768" controls="heading" -->

## Types

`EuiSideNav` shows a list of links and actions, with nested pages. For a collapsible navigation of a whole app, use [collapsible nav](/docs/components/collapsible-nav/). For a tree of items that users expand and collapse, use [tree view](/docs/components/tree-view/).

## Usage

### Items

Configure the content by passing an `items` array. Each item needs an `id` and a `name`. Add `items` to an item to nest it.

Use `href` for a link and `onClick` for an action. Use `icon` to add a small icon, and `disabled` to disable an item. Long names truncate by default. Set `truncate={false}` to let them wrap.

### Side nav heading

`EuiSideNav` renders a `<nav>` element, so give it a heading. Pass a string or node to `heading` to render it in an `<h2>`. Use `headingProps.element` to change the heading element.

If the heading is not needed visually, set `headingProps.screenReaderOnly`, so assistive technology still gets it. The mobile toggle then has no visible text and is labelled "Toggle navigation".

<!-- eui-story id="navigation-euisidenav--screen-reader-only-heading" label="EuiSideNav screen reader only heading" height="77" width="768" -->

:::{note}
When you provide a heading, it is the default title of the mobile button. Use `mobileTitle` for a different label.
:::

### Mobile menu

Control the mobile menu with both `toggleOpenOnMobile` and `isOpenOnMobile`. The `toggleOpenOnMobile` callback must set `isOpenOnMobile`, which controls whether the navigation is visible.

The example forces the mobile layout with `mobileBreakpoints`.

<!-- eui-story id="navigation-euisidenav--mobile-menu" label="EuiSideNav mobile menu" height="81" width="768" -->

### Complex side nav

`EuiSideNav` supports multiple top level sections and deeply nested, tree-based data. Give each item a unique `id`. Duplicate `name` values cause `id` collisions when you generate the ids from names.

<!-- eui-story id="navigation-euisidenav--complex" label="EuiSideNav complex" height="81" width="768" -->

### Current page

Set `isSelected` on the current item. Its parent items open.

### Nested item options

The children of nested items show progressively as users move through the pages. To bypass this and force an item open, set `forceOpen: true` on it.

Arrow indicators show only when an item has children but has no interaction of its own, which means no `onClick` and no `href`. The component then handles toggling the children. Root items are always open.

<!-- eui-story id="navigation-euisidenav--force-open" label="EuiSideNav force open" height="81" width="768" -->

### Emphasized side nav sections

Set `emphasize` on an item to enhance the look of that section and its nested items. This helps when you need to indicate a dynamic navigation item, such as a user-created object. The example below sets it on a section.

:::{note} Extra style needed
The background color of an emphasized item extends past the horizontal bounds of the component, so that it reaches the bounds of its parent. Add `overflow: hidden` to the container where it should stop.
:::

<!-- eui-story id="navigation-euisidenav--with-emphasis" label="EuiSideNav emphasis" height="204" width="768" -->

## Guidelines

### Root items

Be consistent with how you use root items, and whether they only label a section. Mixing linked and non-linked root items confuses users. Stay consistent across your whole application and platform.

## API

<!-- eui-api definitions="EuiSideNav:side_nav/side_nav,EuiSideNavItemType:side_nav/side_nav_types,EuiSideNavHeadingProps:side_nav/_side_nav_heading" -->

## Related guidance

- [Collapsible nav](/docs/components/collapsible-nav/)
- [Tree view](/docs/components/tree-view/)
