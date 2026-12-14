---
title: Key pad menu
description: 'Tiled menu of icon items, three per row.'
docs_path: key-pad-menu
---

# Key pad menu

`EuiKeyPadMenu` shows `EuiKeyPadMenuItem` components as tiles. The width is fixed, so it fits three items per row, then wraps.

<!-- eui-story id="navigation-euikeypadmenu-euikeypadmenu--documentation" label="EuiKeyPadMenu" height="230" -->

## Usage

### Items

`EuiKeyPadMenu` only wraps the items, so declare each `EuiKeyPadMenuItem` yourself. An item is a link with `href` or a button with `onClick`.

Give each item a text `label`, and pass the icon as `children`.

### Toggles

For a toggle button with `isSelected`, set both `true` and `false` explicitly so the attribute is always added.

### Beta items

For an item that is not GA, set `betaBadgeLabel` and `betaBadgeTooltipContent`. A label alone shows its first letter. Add `iconType` to replace the letter.

### Checkable items

Set `checkable="multi"` on items for checkboxes, or `"single"` for radios.

Pass `checkable` on the menu as `true` or as an object with a `legend`. This wraps the items in a `fieldset` with a `legend`. For radio items, give each item the same `name`. To hide the visible legend, use `ariaLegend` instead of `legend`.

The example below shows radio items with a visible legend.

<!-- eui-story id="navigation-euikeypadmenu-euikeypadmenu--documentation-checkable" label="EuiKeyPadMenu checkable" height="148" -->

## Guidelines

### Navigation landmarks

:::{accessibility} Accessibility recommendation
If the menu provides navigation for your application, wrap the `EuiKeyPadMenu` with `<nav aria-label="Nav title"></nav>`.
:::

## API

<!-- eui-api definitions="EuiKeyPadMenu:key_pad_menu/key_pad_menu,EuiKeyPadMenuItem:key_pad_menu/key_pad_menu_item" -->

## Related guidance

- [Beta badge](/docs/components/beta-badge/)
