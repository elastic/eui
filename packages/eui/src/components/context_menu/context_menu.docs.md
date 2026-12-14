---
title: Context menu
description: 'A list of actions, with nested panels for complex trees. Shown in a popover.'
docs_path: context-menu
---

# Context menu

`EuiContextMenu` is a nested menu for navigating complex trees. Use `EuiContextMenuPanel` for a simple menu with no nesting and no title.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--documentation" label="EuiContextMenu" height="320" -->

## Usage

### Nested panels

Give each panel an `id` in `panels`, and set `initialPanelId` to the panel to show first. Open a nested panel with an item that sets `panel` to that panel's `id`.

### Custom content

Use `content` instead of `items` to show custom content in a panel. Set `width` to control the panel width. You can also pass React elements as children to `EuiContextMenuPanel`. To change how an item looks, use `renderItem`.

The example below shows a panel with custom content.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--documentation-custom-content" label="EuiContextMenu custom content" height="340" -->

### Separators

Set `{ isSeparator: true }` on an item to add a separator. Other props on that item are passed to `EuiHorizontalRule`.

### Scrolling

Set `height` on `EuiContextMenu` or `EuiContextMenuPanel` to make the items scroll. The title and any content outside the scroll area stay fixed.

## Guidelines

Place the menu in an `EuiPopover`.

:::{accessibility}
Set `aria-current="true"` on the selected item in `EuiContextMenuPanel`. It tells screen readers which item is selected.
:::

## API

<!-- eui-api definitions="EuiContextMenu:context_menu/context_menu,EuiContextMenuPanel:context_menu/context_menu_panel,EuiContextMenuItem:context_menu/context_menu_item" -->

## Related guidance

- [Popover](/docs/components/popover/)
- [Pagination](/docs/components/pagination/)
