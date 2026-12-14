---
title: List group
description: 'A formatted list of clickable or linked items.'
docs_path: list-group
---

# List group

`EuiListGroup` presents `EuiListGroupItem`s as a neatly formatted list, for example a list of links or actions.

<!-- eui-story id="display-euilistgroup-euilistgroup--documentation" label="EuiListGroup" height="126" controls="bordered,color" -->

## Types

Use [pinnable list group](/docs/components/pinnable-list-group/) when users pin items. It takes the same props.

## Usage

### Items

Pass items as `EuiListGroupItem` children or as an array in `listItems`. Set `href` on an item to render a link, or `onClick` to render a button.

### External links

`target="_blank"` on an item sets `external` to `true`. Set `external` yourself for other external links.

### Extra actions

`extraAction` adds a secondary icon button to an item, for example to pin, favorite or delete it.

### Colors

Set `color` on the group to color all items. An item with its own `color` keeps it.

### Truncated labels

In small containers, use `showToolTips` and `wrapText` to handle truncated labels. The tooltip shows the `label` by default. Use `toolTipText` or `toolTipProps` on an item to change it.

The example below shows a narrow list. Hover a truncated label to read the full text.

<!-- eui-story id="display-euilistgroup-euilistgroup--documentation-truncated" label="EuiListGroup truncated labels" height="92" -->

## Guidelines

### Accessibility

Always set `aria-label` in `extraAction`. The button is an icon with no text.

### Links and actions

Don't use `href` and `onClick` together on an item. It may cause problems.

## API

<!-- eui-api definitions="EuiListGroup:list_group/list_group,EuiListGroupItem:list_group/list_group_item" -->

## Related guidance

- [Pinnable list group](/docs/components/pinnable-list-group/)
