---
title: Loading chart
description: 'A loading indicator for visualizations.'
docs_path: loading-chart
---

# Loading chart

`EuiLoadingChart` shows that a visualization is loading.

<!-- eui-story id="display-euiloadingchart--playground" label="EuiLoadingChart" height="47" controls="size" -->

## Usage

### Size

Set `size` to `m`, `l` or `xl`. The default is `m`.

<!-- eui-story id="display-euiloadingchart--sizes" label="Sizes" height="60" -->

### Accessible label

The chart has `role="progressbar"` and a default `aria-label`. Pass your own `aria-label` when the default does not describe what is loading.

## Guidelines

### Where to use it

Use it to show that a visualization is loading, only where a chart will appear. For other content, use [loading spinner](/docs/components/loading-spinner/).

### Use loaders sparingly

Prefer showing real [progress](/docs/components/progress/) over an infinite indicator. See [loading spinner](/docs/components/loading-spinner/#guidelines) for when to use one or several loaders on a page.

## API

<!-- eui-api definitions="EuiLoadingChart:loading/loading_chart" -->

## Related guidance

- [Loading spinner](/docs/components/loading-spinner/)
- [Progress](/docs/components/progress/)
