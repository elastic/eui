---
title: Timeline
description: 'A vertical thread of items, each with an icon and event content.'
docs_path: timeline
---

# Timeline

`EuiTimeline` standardizes how a timeline thread is displayed. Pass an array of item objects to `items`, or render `EuiTimelineItem` children.

<!-- eui-story id="display-euitimeline-euitimeline--documentation" label="EuiTimeline" height="188" controls="gutterSize" -->

## Types

`EuiTimeline` can build any type of timeline. For more specific use cases, consider:

- [Steps](/docs/components/steps/): a timeline for instructional content that must be done in a particular order and may show progress.
- [Comment list](/docs/components/comment-list/): a timeline of comments or logged actions that a user or a system has performed.

## Usage

### Timeline

Pass an array of item objects to the `items` prop of `EuiTimeline` to generate a timeline thread.

:::{accessibility} Accessibility requirement
You must wrap your `EuiTimelineItem`s in an `EuiTimeline`. Give the `EuiTimeline` a descriptive `aria-label`, or set `aria-labelledby` to the ID of an external text label.
:::

### Timeline item

Each `EuiTimelineItem` has two parts: an icon on the left and an event on the right. To create an item, set these props:

- `icon`: the main icon on the left. Pass any `IconType` string or a custom node, such as `EuiAvatar`. Do not use an element larger than 40x40.
- `children`: any node as the event content.

Give each item an `iconAriaLabel` when its icon carries meaning.

### A timeline thread with multiple items

Create a thread by rendering several `EuiTimelineItem`s in one `EuiTimeline`, or by passing them in `items`. This applies the timeline styles and uses the right semantic elements for screen readers.

When you set `icon` and `children` on each item, keep these in mind:

- `icon`: use icons of the same size for visual consistency.
- `children`: for one line of text, wrap the content in `EuiText`. For multi-line content, use `EuiPanel` or `EuiSplitPanel`. For components such as editors, pass the children with no wrapper.

The example below shows several items with `EuiSplitPanel` as the content wrapper.

<!-- eui-story id="display-euitimeline-euitimeline--documentation-split-panel" label="EuiTimeline with EuiSplitPanel" height="221" -->

### Spacing and alignment

Set `verticalAlign="top"` on an item when its content is tall, so the icon aligns with the top of the event. Use `gutterSize` on `EuiTimeline` to set the space between items.

## API

<!-- eui-api definitions="EuiTimeline:timeline/timeline,EuiTimelineItem:timeline/timeline_item,EuiTimelineItemEvent:timeline/timeline_item_event,EuiTimelineItemIcon:timeline/timeline_item_icon" -->

## Related guidance

- [Steps](/docs/components/steps/)
- [Comment list](/docs/components/comment-list/)
