---
title: Key pad menu
description: 'Tiled menu of icon items, three per row.'
docs_path: key-pad-menu
---

# Key pad menu

`EuiKeyPadMenu` shows `EuiKeyPadMenuItem` components as tiles. The width is fixed. It fits three items, then wraps.

<!-- eui-story id="navigation-euikeypadmenu-euikeypadmenu--documentation" label="EuiKeyPadMenu" height="230" -->

## Usage

- `EuiKeyPadMenu` only wraps the items. Declare each `EuiKeyPadMenuItem` yourself.
- An item is a link with `href` or a button with `onClick`.
- An item needs a text `label`. Pass the icon as `children`.
- For a toggle button with `isSelected`, set both `true` and `false` explicitly so the attribute is always added.
- For an item that is not GA, set `betaBadgeLabel` and `betaBadgeTooltipContent`. A label alone shows its first letter. Add `iconType` to replace the letter.
- Set `checkable="multi"` for checkboxes or `"single"` for radios.
- For checkable items, pass `checkable` on the menu as `true` or an object with a `legend`. This wraps the items in a `fieldset` with a `legend`.
- For radio items, give each item the same `name`. To hide the visible legend, use `ariaLegend` instead of `legend`.

## Accessibility

- If the menu navigates the app, wrap it in `<nav aria-label="Nav title">`.

## API

<!-- eui-api definitions="EuiKeyPadMenu:key_pad_menu/key_pad_menu,EuiKeyPadMenuItem:key_pad_menu/key_pad_menu_item" -->

## Related guidance

- [Beta badge](/docs/components/beta-badge/)
