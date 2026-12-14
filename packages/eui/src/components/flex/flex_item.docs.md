---
title: Flex item
description: 'A child of a flex group or flex grid that controls how it grows.'
docs_path: flex-item
---

# Flex item

`EuiFlexItem` is the child of `EuiFlexGroup` and `EuiFlexGrid`. It sets how an item grows inside its parent.

<!-- eui-story id="layout-euiflexitem--documentation" label="EuiFlexItem" height="44" width="768" controls="grow" -->

## Usage

### Growing and sizing

Items grow by default. Use `grow={false}` to stop an item from stretching. Set `grow` to a number from 1 to 10 for proportional widths.

:::{warning}
The `grow` prop only applies within `EuiFlexGroup`. `EuiFlexGrid` ignores it and enforces the same width for each item.
:::

### Direct children

:::{warning}
To work correctly, `EuiFlexItem` must be a direct child of `EuiFlexGroup` or `EuiFlexGrid`. Don't add any HTML wrappers between them.
:::

Each item has `display: flex` so nested groups and grids can stretch. This can change how multiple children, or children with their own `display`, lay out. Wrap the children in a `<div />` or `<span />` to fix it. For example, a button widens unless wrapped.

<!-- eui-story id="layout-euiflexitem--documentation-wrapped-content" label="EuiFlexItem nested" height="68" width="768" -->

You can sometimes leave out `EuiFlexItem` when you don't want its flex and grow behavior. The group still aligns its children.

### Panels

`EuiPanel` grows vertically to fill its `EuiFlexItem`.

## API

<!-- eui-api definitions="EuiFlexItem:flex/flex_item" -->

## Related guidance

- [Flex group](/docs/components/flex-group/)
- [Flex grid](/docs/components/flex-grid/)
- [Panel](/docs/components/panel/)
