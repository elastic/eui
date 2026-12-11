---
title: List group
description: 'A formatted list of clickable or linked items.'
docs_path: list-group
---

# List group

`EuiListGroup` presents `EuiListGroupItem`s as a neatly formatted list, for example a list of links or actions.

<!-- eui-story id="display-euilistgroup-euilistgroup--documentation" label="EuiListGroup" height="126" -->

## Usage

- Pass items as `EuiListGroupItem` children or as an array in `listItems`.
- Set `href` on an item to render a link, or `onClick` to render a button.
- Use `isActive` and `isDisabled` to set the item state.
- Setting `target="_blank"` defaults `external` to `true`. Set `external` manually for other external links.
- `extraAction` adds a secondary icon button to an item, for example to pin, favorite or delete it. It accepts `iconType`, `color`, `onClick` and `alwaysShow`.
- Set `bordered` on the group for a bordered presentation.
- Set `color` (`primary`, `text` or `subdued`) on the group or on single items. The default is `text`.
- In small containers, use `showToolTips` and `wrapText` to handle truncated labels. Use `toolTipText` and `toolTipProps` on an item to customize its tooltip. The default tooltip text is the `label`.

## Guidelines

- Always set `aria-label` in `extraAction`.
- Don't use `href` and `onClick` together on an item. It may cause problems.

## API

<!-- eui-api definitions="EuiListGroup:list_group/list_group,EuiListGroupItem:list_group/list_group_item" -->

## Related guidance

- [Pinnable list group](/docs/components/pinnable-list-group/)
