---
title: Context menu
description: 'A list of actions, with nested panels for complex trees. Shown in a popover.'
docs_path: context-menu
---

# Context menu

`EuiContextMenu` is a nested menu for navigating complex trees. Use `EuiContextMenuPanel` for a simple menu with no nesting and no title.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--documentation" label="EuiContextMenu" height="320" -->

## Usage

- Pass `panels`. Give each panel an `id`, and set `initialPanelId` to the panel to show first.
- Open a nested panel with an item that sets `panel` to the panel's `id`.
- Use `content` instead of `items` to show custom content in a panel. Set `width` to control the panel width.
- Set `{ isSeparator: true }` on an item to add a separator. Other props are passed to `EuiHorizontalRule`.
- Use `renderItem` to render a custom item.
- Set `height` on `EuiContextMenu` or `EuiContextMenuPanel` to make the items scroll. The title and any content outside the scroll area stay fixed.
- Pass React elements as children to `EuiContextMenuPanel` to show custom content.

## Guidelines

- Place the menu in an `EuiPopover`.
- Set `aria-current="true"` on the selected item in `EuiContextMenuPanel`. It tells screen readers which item is selected.

## API

<!-- eui-api definitions="EuiContextMenu:context_menu/context_menu,EuiContextMenuPanel:context_menu/context_menu_panel,EuiContextMenuItem:context_menu/context_menu_item" -->

## Related guidance

- [Popover](/docs/components/popover/)
- [Pagination](/docs/components/pagination/)
