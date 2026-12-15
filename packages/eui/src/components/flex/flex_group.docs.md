---
title: Flex group
description: 'A flex layout for a single row or column of content.'
docs_path: flex-group
---

# Flex group

`EuiFlexGroup` sets up layouts for a single row of content, or a column with `direction="column"`. By default, each `EuiFlexItem` stretches to match its siblings.

<!-- eui-story id="layout-euiflexgroup--basic" label="EuiFlexGroup" height="44" width="768" controls="alignItems,direction,gutterSize" -->

## Usage

### Responsive flex groups

The group is responsive by default and stacks items vertically on smaller screens. If you need to disable this, for example for groups used only for alignment and margins rather than layouts, set `responsive={false}` to keep a single row at all screen sizes.

For example, with `alignItems="center"` and an icon in an `EuiFlexItem` with `grow={false}` next to text:

- By default, the icon shows above the text on mobile.
- With `responsive={false}`, the icon stays to the left of the text.

<!-- eui-story id="layout-euiflexgroup--not-responsive" label="EuiFlexGroup responsive" height="44" width="768" controls="responsive" -->

### Display customization

#### Justify and align

`justifyContent` and `alignItems` accept [normal flexbox values](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Aligning_Items_in_a_Flex_Container). Common cases:

- Center a single item: `justifyContent="spaceAround"` with the item set to `grow={false}`.
- Separate two items, one left and one right: `justifyContent="spaceBetween"` with both items set to `grow={false}`.
- Space items evenly: `justifyContent="spaceEvenly"` with the items set to `grow={false}`.
- Center an item vertically next to a taller one: `alignItems="center"`.

Use `EuiFlexItem` with `grow={false}` in these cases so the items do not stretch. See [flex item](/docs/components/flex-item/).

<!-- eui-story id="layout-euiflexgroup--justify-and-align" label="EuiFlexGroup justify and align" height="156" width="768" controls="alignItems,justifyContent" -->

#### Gutter sizing

`gutterSize` sets the spacing between the child `EuiFlexItem` elements. The default is `m`. Options are `none`, `xs`, `s`, `m`, `l` and `xl`.

#### Allowing flex items to wrap

Set `wrap` when the group contains `EuiFlexItem` elements with minimum widths that should wrap as the container becomes narrower.

<!-- eui-story id="layout-euiflexgroup--wrapping" label="EuiFlexGroup wrap" height="204" width="768" controls="wrap" -->

#### Changing direction

Use the `direction` prop to change the direction: `row`, `rowReverse`, `column` or `columnReverse`.

### Nesting flex layouts

`EuiFlexGroup` and `EuiFlexGrid` can nest within themselves indefinitely. For example, turn off growth on an item of a group, then nest another group or a grid inside it.

<!-- eui-story id="layout-euiflexgroup--nested" label="Nested EuiFlexGroup" height="196" width="768" -->

:::{warning} Flex items are also a flexbox
To support nested stretching of items, `EuiFlexItem` also has `display: flex`. If your children are not behaving correctly, use one of the [flex item workarounds](/docs/components/flex-item/).
:::

### Overriding output component type

Pass the `component` prop to `EuiFlexGroup`, `EuiFlexGrid` or `EuiFlexItem` to change the rendered element from the default `div`. It can be any valid React component type, such as a tag name string like `span` or a React component.

This lets you use semantic tags such as `form` with flex layouts, or follow rules about nesting block elements inside inline elements. For example, use `component="p"` on the group and `component="span"` on its items to avoid HTML validation issues.

## API

<!-- eui-api definitions="EuiFlexGroup:flex/flex_group" -->

## Related guidance

- [Flex grid](/docs/components/flex-grid/)
- [Flex item](/docs/components/flex-item/)
