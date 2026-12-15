---
title: Tree view
description: 'Shows nested items, such as a file directory. Not for primary navigation.'
docs_path: tree-view
---

# Tree view

`EuiTreeView` shows nested items, such as a file directory. It is not for primary navigation. Use [side nav](/docs/components/side-nav/) instead.

<!-- eui-story id="navigation-euitreeview-euitreeview--basic" label="EuiTreeView" height="156" controls="display,expandByDefault,showExpansionArrows" -->

## Usage

### Nodes

Pass the nodes to `items`. `EuiTreeView` doesn't accept `children`. Give each node a `label` and a unique `id`. Nest nodes with the `children` prop.

Pass `className` to a node to style it on its own.

### Icons

Use `icon` for any icon or `EuiToken`. Use `iconWhenExpanded` for a different icon when the node is open.

<!-- eui-story id="navigation-euitreeview-euitreeview--with-icons" label="EuiTreeView icons" height="130" -->

### Expansion

Set `isExpanded` on a node to open it on load. Set `expandByDefault` on the tree to open all nodes with children.

Set `showExpansionArrows` to show an arrow on nodes with children. Use it when the icons don't show that a node has children.

<!-- eui-story id="navigation-euitreeview-euitreeview--expansion" label="EuiTreeView expansion" height="156" controls="showExpansionArrows" -->

### Density

Use `display="compressed"` for a smaller tree. Pair it with a small `EuiIcon` and an extra small `EuiToken`.

<!-- eui-story id="navigation-euitreeview-euitreeview--compressed" label="EuiTreeView compressed" height="100" controls="display" -->

### Click behavior

Set `callback` on a node to run code when it is clicked. The node always opens or closes.

<!-- eui-story id="navigation-euitreeview-euitreeview--with-callback" label="EuiTreeView click callback" height="92" -->

## Guidelines

:::{accessibility} Accessibility recommendation
Give each tree view a descriptive `aria-label` or `aria-labelledby`. The tree builds in keyboard navigation: arrow keys move through the tree, and Space and Return also work.
:::

## API

<!-- eui-api definitions="EuiTreeView:tree_view/tree_view,EuiTreeViewItem:tree_view/tree_view_item,Node:tree_view/tree_view" -->

## Related guidance

- [Side nav](/docs/components/side-nav/)
