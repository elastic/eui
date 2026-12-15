---
title: Stat
description: 'Prominent text or number values with a description.'
docs_path: stat
---

# Stat

`EuiStat` displays a prominent value (`title`) with a `description`. Use it for single-value summaries on dashboards and page layouts.

<!-- eui-story id="display-euistat--playground" label="EuiStat" height="84" controls="isLoading,reverse,textAlign,titleSize" -->

## Usage

### Color variants

Change the color of the `title` with `titleColor`. By default it uses the `default` color. For proper color contrast, only a limited set of EUI colors is offered: `default`, `subdued`, `primary`, `success`, `warning`, `danger` and `accent`. Any other value is set as a raw CSS color, so check its contrast yourself.

<!-- eui-story id="display-euistat--title-color" label="EuiStat title color" height="84" controls="titleColor" -->

### Text alignment

By default, the text is left aligned. Use `textAlign` to align it to the `center` or `right`.

### Title size

The `title` uses the `EuiTitle` component, so `titleSize` takes the same sizes. All `EuiTitle` sizes are available. The suggested sizes are `l`, `m`, `s`, `xs`, `xxs` and `xxxs`. The default is `l`. The size of the `description` label can't be changed with props.

### Reverse the order

By default, the `description` (label) shows above the `title` (value). Set `reverse` to `true` to show the `description` below the `title`.

### Stat loading

With `isLoading`, the `title` shows two flashing dashes instead of the provided title, to indicate the loading status.

### Component variants

`EuiStat` is useful to build single-value visualizations and summaries for dashboards and page layouts, and to communicate trends over time. The `description` accepts a node, and `children` render after the `title` and `description` for extra details. For example, put an icon and a percentage in the `description` or `children` to show a trend, and color them to match `titleColor`. The example below shows a trend.

<!-- eui-story id="display-euistat--with-trend" label="EuiStat trend" height="140" -->

## API

<!-- eui-api definitions="EuiStat:stat/stat" -->
