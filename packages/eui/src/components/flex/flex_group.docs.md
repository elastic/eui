---
title: Flex group
description: 'A flex layout for a single row or column of content.'
docs_path: flex-group
---

# Flex group

`EuiFlexGroup` sets up layouts for a single row of content, or a column with `direction="column"`. By default, each `EuiFlexItem` stretches to match its siblings.

<!-- eui-story id="layout-euiflexgroup--documentation" label="EuiFlexGroup" height="44" width="768" controls="alignItems,direction,gutterSize" -->

## Usage

### Responsive behavior

The group is responsive by default and stacks items vertically on small screens. Set `responsive={false}` to keep one row at all sizes, for example for groups used only for alignment and margins.

### Alignment

`justifyContent` and `alignItems` take normal flexbox values.

### Item sizing

Use `grow={false}` on items that should not stretch, for example to separate two items or center a single one.

### Wrapping

Set `wrap` when items have minimum widths and should wrap in narrow containers.

### Spacing

`gutterSize` sets the spacing between items. The default is `m`.

## API

<!-- eui-api definitions="EuiFlexGroup:flex/flex_group" -->

## Related guidance

- [Flex grid](/docs/components/flex-grid/)
- [Flex item](/docs/components/flex-item/)
