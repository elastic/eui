---
title: Progress
description: 'A horizontal bar that shows loading or the completion of a task.'
docs_path: progress
---

# Progress

`EuiProgress` shows that something is loading, or how far a task has come. It stretches to the full width of its container.

<!-- eui-story id="display-euiprogress--basic" label="EuiProgress" height="52" controls="color,size" -->

## Types

### Indeterminate

By default, `EuiProgress` is in an indeterminate loading state and renders as a single `div`, until you set `max` and `value`. Use it when you do not know how long the task takes.

<!-- eui-story id="display-euiprogress--indeterminate" label="EuiProgress nested" height="36" -->

### Determinate

Once `max` and `value` are set, the bar is determinate and renders an HTML5 `progress` tag. Use it when you know how far the task has come.

## Usage

### Sizes

`size` sets the vertical height of both determinate and indeterminate bars: `xs`, `s`, `m` or `l`. The bar always stretches to 100% of the width of its container.

### Colors

`color` accepts any basic color (`primary`, `success`, `warning`, `danger`, `subdued`, `accent`, `accentSecondary`) or a visualization palette color (`vis0` through `vis9`). To learn more about color usage, see the [Colors](/docs/getting-started/theming/tokens/colors/) page.

You can also pass any valid CSS color string, like a hex value or a named color. Each `valueText` renders in a high contrast version of the color.

### Progress for charts

A determinate bar works as a simple bar chart. Use `label` and `valueText` to show the data for each bar.

<!-- eui-story id="display-euiprogress--chart" label="EuiProgress nested" height="104" -->

`valueText={true}` adds a % sign next to the `value`. To show custom text, pass a node as `valueText` instead.

### Position

`position` can align the bar to be `fixed` or `absolute`. With both, the background color of the base bar is dropped, because the wrapping element already sets the width. For `absolute`, the wrapping element needs `position: relative`.

<!-- eui-story id="display-euiprogress--fixed-position" label="EuiProgress fixed position" height="28" -->

## Guidelines

### Progress bars over fixed headers

:::{warning} Progress bars over fixed headers
Using the `fixed` position may hide `EuiProgress` behind another fixed element when its parent wrapper has a lower `z-index`, such as `EuiHeader`. In that case, wrap `EuiProgress` in an `EuiPortal`.
:::

## API

<!-- eui-api definitions="EuiProgress:progress/progress" -->
