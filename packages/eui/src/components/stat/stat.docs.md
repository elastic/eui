---
title: Stat
description: 'Prominent text or number values with a description.'
docs_path: stat
---

# Stat

`EuiStat` displays a prominent value (`title`) with a `description`. Use it for single-value summaries on dashboards and page layouts.

<!-- eui-story id="display-euistat--documentation" label="EuiStat" height="84" -->

## Usage

- `titleColor` is limited to a set of colors that keep contrast. The default is `full`.
- `titleSize` uses `EuiTitle` sizes. The default is `l`. Suggested sizes are `l`, `m`, `s`, `xs`, `xxs` and `xxxs`. The `description` can't be resized.
- `textAlign` is `left` by default.
- `reverse` puts the `description` below the `title`. By default it is above.
- `isLoading` swaps the `title` for two flashing dashes.
- Use `children` for extra details such as trends.

## API

<!-- eui-api definitions="EuiStat:stat/stat" -->
