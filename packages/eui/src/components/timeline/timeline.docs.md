---
title: Timeline
description: 'A vertical thread of items, each with an icon and event content.'
docs_path: timeline
---

# Timeline

`EuiTimeline` standardizes how a timeline thread is displayed. Pass an array of item objects to `items`, or render `EuiTimelineItem` children.

<!-- eui-story id="display-euitimeline-euitimeline--documentation" label="EuiTimeline" height="188" controls="gutterSize" -->

## Types

For ordered instructions with progress, use [Steps](/docs/components/steps/). For comments or logged actions, use [Comment list](/docs/components/comment-list/).

## Usage

### Items

Each item has an `icon` on the left and `children` as the event content on the right. `icon` takes any `IconType` or a custom node, such as `EuiAvatar`. Keep it no larger than 40x40, and use icons of the same size for visual consistency.

Wrap each `EuiTimelineItem` in an `EuiTimeline`. This applies the styles.

:::{accessibility} Accessibility requirement
Wrapping items in `EuiTimeline` is required. It gives the items list semantics for screen readers.
:::

### Spacing

Set `verticalAlign="top"` on an item when its content is tall. Use `gutterSize` to set the space between items.

## Guidelines

### Accessibility

Give `EuiTimeline` an `aria-label`, or point `aria-labelledby` at the ID of an external label. Give each item an `iconAriaLabel` when its icon carries meaning.

### Content

For one line of content, wrap it in `EuiText`. For multi-line content, use `EuiPanel` or `EuiSplitPanel`. For editors and similar components, pass them with no wrapper.

The example below wraps a multi-line item in `EuiSplitPanel`.

<!-- eui-story id="display-euitimeline-euitimeline--documentation-split-panel" label="EuiTimeline with EuiSplitPanel" height="221" -->

## API

<!-- eui-api definitions="EuiTimeline:timeline/timeline,EuiTimelineItem:timeline/timeline_item,EuiTimelineItemEvent:timeline/timeline_item_event,EuiTimelineItemIcon:timeline/timeline_item_icon" -->

## Related guidance

- [Steps](/docs/components/steps/)
- [Comment list](/docs/components/comment-list/)
