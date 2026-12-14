---
title: Pinnable list group
description: 'A list group with visual indicators for pinning items.'
docs_path: pinnable-list-group
---

# Pinnable list group

`EuiPinnableListGroup` wraps `EuiListGroup` and adds a pin action to its items.

<!-- eui-story id="display-euipinnablelistgroup--documentation" label="EuiPinnableListGroup" height="92" -->

## Types

Use [list group](/docs/components/list-group/) for items that can't be pinned. This component takes the same props.

## Usage

### Items and pinning

Pass items in `listItems`. `children` are not supported. Provide `onPinClick` to add the pin action to each item.

Your app manages `listItems` and each item's `pinned` state. The component doesn't store the pinned state.

The example below keeps `pinned` in React state and updates it on each pin click.

<!-- eui-story id="display-euipinnablelistgroup--documentation-pinning" label="EuiPinnableListGroup pinning" height="124" -->

### Turning pinning off

Set `pinnable: false` on an item to turn off pinning for it. A custom `extraAction` on an item overrides pinning.

### Pin titles

Use `pinTitle` and `unpinTitle` to set the pin button titles. Each one is a function that receives the item.

## API

<!-- eui-api definitions="EuiPinnableListGroup:list_group/pinnable_list_group/pinnable_list_group" -->

## Related guidance

- [List group](/docs/components/list-group/)
