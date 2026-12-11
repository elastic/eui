---
title: Tree view
description: 'Shows nested items, such as a file directory. Not for primary navigation.'
docs_path: tree-view
---

# Tree view

`EuiTreeView` shows nested items, such as a file directory. It is not for primary navigation. Use [Side nav](/docs/components/side-nav/) instead.

<!-- eui-story id="navigation-euitreeview-euitreeview--documentation" label="EuiTreeView" height="156" -->

## Usage

- Pass the nodes to `items`. `EuiTreeView` doesn't accept `children`.
- Give each node a `label` and a unique `id`.
- Use `icon` for an `EuiIcon` or `EuiToken`. Use `iconWhenExpanded` for a different icon when the node is open.
- Nest nodes with the `children` prop.
- Set `isExpanded` to open a node on load. Set `expandByDefault` on the tree to open all nodes with children.
- Use `display="compressed"` for a smaller tree. Use a small `EuiIcon` and an extra small `EuiToken` with it.
- Set `showExpansionArrows` to show an arrow on nodes with children. Use it when the icons don't show that a node has children.
- Pass `className` to a node to style it on its own.
- `callback` runs when a node is clicked. The node always opens or closes.

## Guidelines

- Give each tree view a descriptive `aria-label` or `aria-labelledby`.
- Users move through the tree with the arrow keys. Space and Return also work.

## API

<!-- eui-api definitions="EuiTreeView:tree_view/tree_view,EuiTreeViewItem:tree_view/tree_view_item" -->

## Related guidance

- [Side nav](/docs/components/side-nav/)
