---
title: Panel
description: 'A container that groups content with padding, color, border or shadow.'
docs_path: panel
---

# Panel

`EuiPanel` is a building block for containing content. Other components, such as `EuiPage`, `EuiPopover` and `EuiCard`, use it as their base.

<!-- eui-story id="layout-euipanel--documentation" label="EuiPanel" height="76" controls="color,hasBorder,hasShadow,paddingSize" -->

## Types

The default panel is plain, with a 1px border and no shadow. For elevation, set `hasShadow` and remove the border with `hasBorder={false}`. A `transparent` panel has no background, so it only adds padding. To join two or more panels, use [Split panel](/docs/components/split-panel/).

## Usage

### Border and shadow

`hasBorder` and `hasShadow` only apply to `color="plain"` or `"transparent"`. `hasShadow` only applies when `color="plain"` and `hasBorder={false}`.

:::{warning} Allowed combinations depend on the theme
Which mix of `color`, `hasBorder` and `hasShadow` works depends on the current theme. In high contrast mode, shadows are off.
:::

### Padding and color

`paddingSize` accepts `none`, `s`, `m` (default) and `l`. Use `color` sparingly. It adds background shading. Set `borderRadius="none"` to remove rounded corners.

### Sizing

In an `EuiFlexItem`, a panel grows to fill the height. Set `grow={false}` to turn this off.

<!-- eui-story id="layout-euipanel--documentation-grow" label="EuiPanel nested" height="160" width="768" -->

## Guidelines

Reserve panels for content that needs attention. Not everything needs a panel.

Vary styles when nesting three or more panels. Repeating the same style makes the hierarchy unclear. Keep shadows to one layer of a panel stack.

Give sibling panels with the same meaning, such as cards, the same style. To separate main from aside content, emphasize only the main panel.

To use a panel only for containment, set `color="transparent"` and `paddingSize="none"`.

## API

<!-- eui-api definitions="EuiPanel:panel/panel" -->

## Related guidance

- [Split panel](/docs/components/split-panel/)
