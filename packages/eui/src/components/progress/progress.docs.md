---
title: Progress
description: 'A horizontal bar that shows loading or the completion of a task.'
docs_path: progress
---

# Progress

`EuiProgress` shows that something is loading, or how far a task has come. It stretches to the full width of its container.

<!-- eui-story id="display-euiprogress--documentation" label="EuiProgress" height="52" controls="color,size" -->

## Types

Without `max` and `value`, the bar is indeterminate and renders as a single `div`. Use it when you do not know how long the task takes.

<!-- eui-story id="display-euiprogress--documentation-indeterminate" label="EuiProgress nested" height="36" -->

With `max` and `value`, the bar is determinate and renders an HTML5 `progress` tag. Use it when you know how far the task has come.

## Usage

### Size and color

`size` sets the bar height. `color` takes a basic color, a `vis` color, or any valid color string.

### Labels

Use `label` and `valueText` to show the data of each bar. `valueText` renders in a high contrast version of the color. Pass `valueText={true}` to add a % sign, or pass a node for custom text.

### Position

`position="fixed"` or `"absolute"` removes the base bar background. For `absolute`, the parent needs `position: relative`.

## Guidelines

:::{warning} Progress bars over fixed headers
Using the `fixed` position may hide **EuiProgress** behind another fixed element with a higher `z-index`, such as **EuiHeader**. Wrap it in **EuiPortal** to avoid this.
:::

## API

<!-- eui-api definitions="EuiProgress:progress/progress" -->
