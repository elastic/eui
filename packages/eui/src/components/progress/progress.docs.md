---
title: Progress
description: 'A horizontal bar that shows loading or the completion of a task.'
docs_path: progress
---

# Progress

`EuiProgress` shows that something is loading, or how far a task has come. It stretches to the full width of its container.

<!-- eui-story id="display-euiprogress--documentation" label="EuiProgress" height="52" -->

## Usage

- Without `max` and `value`, the bar is indeterminate and renders as a single `div`.
- With `max` and `value`, the bar is determinate and renders an HTML5 `progress` tag.
- `size` sets the bar height.
- `color` takes a basic color, `vis0` to `vis9`, or any valid color string. `valueText` renders in a high contrast version of the color.
- Use `label` and `valueText` to show the data of each bar. `valueText={true}` adds a % sign. Pass a node for custom text.
- `position="fixed"` or `"absolute"` drops the base bar background. For `absolute`, the parent needs `position: relative`.

## Guidelines

- A `fixed` bar can be hidden behind another fixed element with a higher `z-index`, such as `EuiHeader`. Wrap it in `EuiPortal`.

## API

<!-- eui-api definitions="EuiProgress:progress/progress" -->
