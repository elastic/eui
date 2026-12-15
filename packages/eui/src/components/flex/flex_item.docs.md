---
title: Flex item
description: 'A child of a flex group or flex grid that controls how it grows.'
docs_path: flex-item
---

# Flex item

`EuiFlexItem` is the child of `EuiFlexGroup` and `EuiFlexGrid`. It sets how an item grows inside its parent.

<!-- eui-story id="layout-euiflexitem--basic" label="EuiFlexItem" height="44" width="768" controls="grow" -->

## Usage

:::{warning}
To work correctly, `EuiFlexItem` must be a direct child of `EuiFlexGroup` or `EuiFlexGrid`. Don't add any HTML wrappers between them.
:::

### Flex items are also flex

To allow continued stretching of nested flex groups and grids, each `EuiFlexItem` also has `display: flex`.

This can cause unwanted layouts when an item has several children, or when its child has its own `display` value. The simplest fix is to wrap the children in an HTML element such as a `<div />` or `<span />`. For example, a button widens to fill its item unless you wrap it.

<!-- eui-story id="layout-euiflexitem--wrapped-content" label="EuiFlexItem nested" height="68" width="768" -->

Alternatively, you can sometimes omit `EuiFlexItem` completely when you don't want its flex and grow behavior. The parent `EuiFlexGroup` still aligns its children as usual, for example with `justifyContent="spaceBetween"` and `alignItems="center"`.

### Panels grow vertically to fill flex items

`EuiPanel` grows to fill the `EuiFlexItem` that contains it. Set `grow={false}` on the panel to keep it at its content height. This is useful when one item holds taller content, such as a side nav, and you want a panel next to it to expand with it.

<!-- eui-story id="layout-euiflexitem--panels-in-items" label="EuiFlexItem panels" height="128" width="768" -->

### Grow

:::{warning}
The `grow` prop only applies within `EuiFlexGroup`. `EuiFlexGrid` ignores it and enforces the same width for each item.
:::

#### Turning off item stretching

By default, all items grow horizontally within their group when `grow` is not set. Turn this off for an item with `grow={false}`.

#### Proportional widths of items

Set `grow` to a number from 1 to 10 on each item to make it take up a proportional share of the group. Content wraps when it can. An item with content that cannot wrap expands to fit it.

<!-- eui-story id="layout-euiflexitem--proportional-widths" label="EuiFlexItem proportional widths" height="44" width="768" -->

### Overriding output component type

`EuiFlexItem` also accepts the `component` prop. See [flex group](/docs/components/flex-group/).

## API

<!-- eui-api definitions="EuiFlexItem:flex/flex_item" -->

## Related guidance

- [Flex group](/docs/components/flex-group/)
- [Flex grid](/docs/components/flex-grid/)
- [Panel](/docs/components/panel/)
