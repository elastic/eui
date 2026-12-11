---
title: Flex item
description: 'A child of a flex group or flex grid that controls how it grows.'
docs_path: flex-item
---

# Flex item

`EuiFlexItem` is the child of `EuiFlexGroup` and `EuiFlexGrid`. It sets how an item grows inside its parent.

<!-- eui-story id="layout-euiflexitem--documentation" label="EuiFlexItem" height="108" -->

## Usage

- It must be a direct child of `EuiFlexGroup` or `EuiFlexGrid`. No HTML wrappers in between.
- Items grow by default. Use `grow={false}` to stop an item from stretching.
- Set `grow` to a number from 1 to 10 for proportional widths.
- `grow` only applies in `EuiFlexGroup`. `EuiFlexGrid` ignores it and enforces the same width for each item.
- Each item has `display: flex` so nested groups and grids can stretch. This can change how multiple children or children with their own `display` lay out. Wrap the children in a `<div />` or `<span />` to fix it. For example, a button widens unless wrapped.
- You can sometimes omit `EuiFlexItem` when its flex and grow behavior is not wanted. The group still aligns its children.
- `EuiPanel` grows vertically to fill its `EuiFlexItem`.

## API

<!-- eui-api definitions="EuiFlexItem:flex/flex_item" -->

## Related guidance

- [Flex group](/docs/components/flex-group/)
- [Flex grid](/docs/components/flex-grid/)
- [Panel](/docs/components/panel/)
