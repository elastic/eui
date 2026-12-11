---
title: Pinnable list group
description: 'A list group with visual indicators for pinning items.'
docs_path: pinnable-list-group
---

# Pinnable list group

`EuiPinnableListGroup` wraps `EuiListGroup` and adds a pin action to its items.

<!-- eui-story id="display-euipinnablelistgroup--documentation" label="EuiPinnableListGroup" height="92" -->

## Usage

- Pass items in `listItems`. `children` are not supported.
- Provide `onPinClick` to add the pin action to each item.
- Your app manages `listItems` and each item's `pinned` state.
- Set `pinnable: false` on an item to turn pinning off for it.
- A custom `extraAction` on an item overrides pinning.
- Use `pinTitle` and `unpinTitle` to set the pin button titles.

## API

<!-- eui-api definitions="EuiPinnableListGroup:list_group/pinnable_list_group/pinnable_list_group" -->

## Related guidance

- [List group](/docs/components/list-group/)
