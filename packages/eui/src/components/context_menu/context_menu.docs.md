---
title: Context menu
description: 'A list of actions, with nested panels for complex trees. Shown in a popover.'
docs_path: context-menu
---

# Context menu

`EuiContextMenu` is a nested menu system for navigating complicated trees. It lives inside an `EuiPopover`, which can wrap any component, such as a button.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--basic" label="EuiContextMenu" height="320" -->

## Types

- `EuiContextMenu` builds a menu from a `panels` array. Panels can nest and can hold custom content.
- `EuiContextMenuPanel` is a single panel. Use it for a simple menu with no nesting and no title.
- `EuiContextMenuItem` is one item in a panel. `EuiContextMenu` creates items from the `items` of each panel. Use it directly as a child of `EuiContextMenuPanel`.

## Usage

### Nested panels

Give each panel an `id` in `panels`, and set `initialPanelId` to the panel to show first. Open a nested panel with an item that sets `panel` to that panel's `id`. Give a panel a `title` to show a header that also takes the user back to the previous panel.

Set `initialFocusedItemIndex` on a panel to choose which item gets focus when the panel opens. Use `onPanelChange` to react to every panel change.

### Item options

Items in a panel support these options:

- `onClick` runs a handler.
- `href` (with `target` and `rel`) turns the item into a link. `target="_blank"` also shows an external link icon.
- `icon` takes an icon type, an app icon type or an `EuiIcon` element, which lets you customize its size and color.
- `toolTipContent` adds a tooltip. Pass `toolTipProps` to configure the underlying `EuiToolTip`.
- `disabled` disables the item. Pair it with a tooltip to explain why.
- `panel` opens a nested panel.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--item-options" label="EuiContextMenu item options" height="260" -->

### Single panel

Use `EuiContextMenuPanel` for simple, non-nested menus. Pass `EuiContextMenuItem` elements as `items`. The example below is a pagination menu with no nesting and no title.

:::{accessibility}
Set `aria-current="true"` on the selected item. It tells screen readers which item is selected.
:::

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--single-panel" label="EuiContextMenuPanel" height="320" -->

### Scrolling

Set `height` on `EuiContextMenu` or `EuiContextMenuPanel` to make the panel scrollable. The title and any content outside the scroll area stay fixed. The items scroll.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--scrollable" label="EuiContextMenu scrollable" height="340" -->

### Custom elements

When you have custom content instead of a list of options, pass React elements as children of `EuiContextMenuPanel`. You can mix `EuiContextMenuItem` elements, an `EuiHorizontalRule` and other components, such as an `EuiSelectable` in an `EuiPanel`.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--custom-elements" label="EuiContextMenuPanel custom elements" height="260" -->

### Panels with mixed items and content

#### Custom panels

Pass React elements to a panel's `content` instead of `items`. The panel shows your content without changes.

If the contents of your panels have different widths, or a panel needs a specific width, set `width` on that panel in the panel tree. It takes a number of pixels.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--custom-content" label="EuiContextMenu custom content" height="340" -->

#### Custom items

Set `{ isSeparator: true }` on an item to add a separator line. The other properties of that item go to an `EuiHorizontalRule`.

To render an item completely your own way, use `renderItem`. It takes a component or any function that returns a JSX node.

<!-- eui-story id="navigation-euicontextmenu-euicontextmenu--custom-items" label="EuiContextMenu custom items" height="300" -->

## Guidelines

### Place the menu in a popover

Wrap the menu in an `EuiPopover` and set `panelPaddingSize="none"` on the popover, so the menu fills it edge to edge.

## API

<!-- eui-api definitions="EuiContextMenu:context_menu/context_menu,EuiContextMenuPanel:context_menu/context_menu_panel,EuiContextMenuItem:context_menu/context_menu_item" -->

## Related guidance

- [Popover](/docs/components/popover/)
- [Pagination](/docs/components/pagination/)
