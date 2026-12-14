---
title: Stat
description: 'Prominent text or number values with a description.'
docs_path: stat
---

# Stat

`EuiStat` displays a prominent value (`title`) with a `description`. Use it for single-value summaries on dashboards and page layouts.

<!-- eui-story id="display-euistat--documentation" label="EuiStat" height="84" controls="isLoading,reverse,textAlign,titleSize" -->

## Usage

### Title

`titleSize` uses `EuiTitle` sizes. The default is `l`. The `description` size is fixed.

`titleColor` takes one of the named colors, which keep contrast. The default is `default`. Any other value is set as a raw CSS color, so check its contrast yourself.

### Layout

`textAlign` is `left` by default. `reverse` puts the `description` below the `title`. By default it is above.

### Loading

`isLoading` swaps the `title` for two flashing dashes.

### Extra details

Use `children` for extra details such as trends.

## API

<!-- eui-api definitions="EuiStat:stat/stat" -->
