---
title: List group
description: 'A formatted list of clickable or linked items.'
docs_path: list-group
---

# List group

`EuiListGroup` presents `EuiListGroupItem`s as a neatly formatted list, for example a list of links or actions.

<!-- eui-story id="display-euilistgroup-euilistgroup--playground" label="EuiListGroup" height="156" controls="bordered,color" -->

## Types

Use [pinnable list group](/docs/components/pinnable-list-group/) when users pin items. It takes the same props.

## Usage

### Items

Pass items as `EuiListGroupItem` children or as an array in `listItems`. Use `bordered` on the group for a bordered presentation. Change an item's state with `isActive` and `isDisabled`.

### List of links

Set `href` on an item to render a link, or `onClick` to render a button. Pass an array of items in `listItems` to build the group from data. Each item can have an `iconType`.

If a link is external or opens in a new tab, set `external` on the item. As with [link](/docs/components/link/), `target="_blank"` sets `external` to `true`.

<!-- eui-story id="display-euilistgroup-euilistgroup--list-of-links" label="EuiListGroup links" height="124" -->

### Secondary link actions

`extraAction` adds a secondary icon button to an item. Use it for actions such as pinning, adding to favorites or deleting an item. It takes `iconType` (required), `onClick`, `color` and `alwaysShow`, plus any other [button icon](/docs/components/button-icon/) prop. The button shows on hover or focus. Set `alwaysShow` to keep it visible, for example for an item that is already a favorite.

Set `isDisabled` in `extraAction` to disable only the secondary button. When the item is disabled, its secondary action is disabled too.

The example below toggles a favorite star. Hover an item to reveal it.

<!-- eui-story id="display-euilistgroup-euilistgroup--extra-action" label="EuiListGroup extra action" height="124" -->

### Text wrapping and tooltips

In small containers, labels are likely to truncate. Use `showToolTips` on the group (or `showToolTip` on an item) to show a tooltip, and `wrapText` to wrap lines instead of truncating them.

The tooltip shows the `label` by default. Use `toolTipText` on an item to change the text, and `toolTipProps` to change the placement, title and other tooltip behavior.

The example below shows a narrow list. Hover a truncated label to read the full text.

<!-- eui-story id="display-euilistgroup-euilistgroup--truncated-labels" label="EuiListGroup truncated labels" height="92" -->

### List item color

Items use the color `text` by default. Set `color` to `primary`, `text` or `subdued` on an item, or set it on `EuiListGroup` to color all items at once. An item with its own `color` keeps it.

<!-- eui-story id="display-euilistgroup-euilistgroup--item-color" label="EuiListGroup item color" height="124" controls="color" -->

## Guidelines

### Accessibility

Always set `aria-label` in `extraAction`. The button is an icon with no text.

### Links and actions

Don't use `href` and `onClick` together on an item. It may cause problems.

## API

<!-- eui-api definitions="EuiListGroup:list_group/list_group,EuiListGroupItem:list_group/list_group_item" -->

## Related guidance

- [Pinnable list group](/docs/components/pinnable-list-group/)
- [Link](/docs/components/link/)
- [Button icon](/docs/components/button-icon/)
