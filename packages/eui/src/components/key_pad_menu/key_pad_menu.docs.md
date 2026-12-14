---
title: Key pad menu
description: 'Tiled menu of icon items, three per row.'
docs_path: key-pad-menu
---

# Key pad menu

`EuiKeyPadMenu` shows `EuiKeyPadMenuItem` components as tiles. The width is fixed, so it fits three items per row, then wraps.

<!-- eui-story id="navigation-euikeypadmenu-euikeypadmenu--documentation" label="EuiKeyPadMenu" height="230" -->

## Usage

### Menu

`EuiKeyPadMenu` is only a wrapping element. Declare each `EuiKeyPadMenuItem` yourself.

### Menu item

An item can act as a link or a button. Set `href` for an anchor or `onClick` for a button. It requires a text `label` and `children` for the [icon](/docs/components/icon/), which gives you full control over the icon.

Set `isSelected` to mark an item as selected. For a toggle button, set both `true` and `false` explicitly so the attribute is always added. Set `isDisabled` to disable an item.

The example shows button items that toggle `isSelected`, a link and a disabled item.

<!-- eui-story id="navigation-euikeypadmenu-euikeypadmenu--documentation-items" label="EuiKeyPadMenu items" height="224" -->

### Beta item

If an item links to a module that is not GA (beta, lab and so on), set `betaBadgeLabel` and `betaBadgeTooltipContent`. The item creates and positions a [beta badge](/docs/components/beta-badge/) for you.

A label alone shows only its first letter in the badge, and the tooltip shows the full label. Pass `betaBadgeIconType` to replace the letter with an icon. Beta badges are not available on checkable items.

<!-- eui-story id="navigation-euikeypadmenu-euikeypadmenu--documentation-beta" label="EuiKeyPadMenu beta items" height="124" -->

### Checkable items

Items can also render as checkbox or radio form controls with `checkable`. Set `checkable="multi"` for checkboxes or `checkable="single"` for radios. Track selection with `isSelected` and `onChange`.

To render the semantically right HTML, set `checkable` on the menu as `true` or as an object with a `legend`. This wraps the items in a `fieldset` with a `legend`.

For radio items, give each item the same `name` so they group correctly. To hide the visible legend and keep a screen reader only one, use `ariaLegend` instead of `legend`.

The example shows radio items with a visible legend.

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
- [Icon](/docs/components/icon/)
