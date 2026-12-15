---
title: Pinnable list group
description: 'A list group with visual indicators for pinning items.'
docs_path: pinnable-list-group
---

# Pinnable list group

`EuiPinnableListGroup` wraps `EuiListGroup` and adds a pin action to its items.

<!-- eui-story id="display-euipinnablelistgroup--basic" label="EuiPinnableListGroup" height="92" -->

## Types

Use [list group](/docs/components/list-group/) for items that can't be pinned. This component takes the same props.

## Usage

### Pinning

Pinning lets users click a pin icon to add an item to a subset of links, most likely shown in a different list group. Provide `onPinClick` and the component adds the pin action to each item automatically.

Your app manages `listItems` and each item's `pinned` state. The component doesn't store the pinned state.

The example below keeps `pinned` in React state and updates it on each pin click.

<!-- eui-story id="display-euipinnablelistgroup--pinning" label="EuiPinnableListGroup pinning" height="124" -->

### Items

The component only supports items in `listItems`. It does not support `children`. Each item takes the same props as a [list group](/docs/components/list-group/) item, plus `pinned`.

### Turning pinning off

Set `pinnable: false` on an item to turn off pinning for it. A custom `extraAction` on an item overrides pinning.

<!-- eui-story id="display-euipinnablelistgroup--pinning-off" label="EuiPinnableListGroup pinning off" height="124" -->

### Pin titles

The pin button needs a title for accessibility. Use `pinTitle` and `unpinTitle` to set the titles, for example to include the item label. Each one is a function that receives the item and returns a string. The defaults are "Pin item" and "Unpin item".

<!-- eui-story id="display-euipinnablelistgroup--pin-titles" label="EuiPinnableListGroup pin titles" height="92" -->

## API

<!-- eui-api definitions="EuiPinnableListGroup:list_group/pinnable_list_group/pinnable_list_group" -->

## Related guidance

- [List group](/docs/components/list-group/)
