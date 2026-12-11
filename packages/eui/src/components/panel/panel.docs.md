---
title: Panel
description: 'A container that groups content with padding, color, border or shadow.'
docs_path: panel
---

# Panel

`EuiPanel` is a building block for containing content. Other components, such as `EuiPage`, `EuiPopover` and `EuiCard`, use it as their base.

<!-- eui-story id="layout-euipanel--documentation" label="EuiPanel" height="76" -->

## Usage

- Panels are flat and bordered by default (`hasBorder`, no `hasShadow`). Use `hasShadow` only when you need elevation.
- `hasBorder` and `hasShadow` only apply to `color="plain"` or `"transparent"`. The default theme does not allow both together.
- `paddingSize` accepts `none`, `s`, `m` (default) and `l`.
- `color` adds background shading. Use it sparingly. `color="transparent"` gives an empty box for padding.
- `borderRadius="none"` removes rounded corners.
- In an `EuiFlexItem`, a panel grows to fill the height. Set `grow={false}` to turn this off.
- For two or more joined panels, use [Split panel](/docs/components/split-panel/).

## Guidelines

- Reserve panels for content that needs attention. Not everything needs a panel.
- Vary styles when nesting three or more panels. Repeating the same style makes the hierarchy unclear.
- Keep shadows to one layer of a panel stack.
- Give sibling panels with the same meaning, such as cards, the same style.
- To separate main from aside content, emphasize only the main panel.
- To use a panel only for containment, set `color="transparent"` and `paddingSize="none"`.

## API

<!-- eui-api definitions="EuiPanel:panel/panel" -->

## Related guidance

- [Split panel](/docs/components/split-panel/)
