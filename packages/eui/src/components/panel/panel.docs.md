---
title: Panel
description: 'A container that groups content with padding, color, border or shadow.'
docs_path: panel
---

# Panel

`EuiPanel` is a building block for containing content. Other components, such as `EuiPage`, `EuiPopover` and `EuiCard`, use it as their base.

<!-- eui-story id="layout-euipanel--playground" label="EuiPanel" height="76" controls="color,hasBorder,hasShadow,paddingSize" -->

## Types

### Default

Panels default to a flat bordered look: `hasBorder` is `true` and `hasShadow` is `false`. Use a shadow only when you need elevation. For that, set `hasShadow` and remove the border with `hasBorder={false}`.

### Transparent

`color="transparent"` gives a quick empty box that only adds padding on all sides.

<!-- eui-story id="layout-euipanel--transparent" label="Transparent panel" height="76" -->

### Split

To join one outer panel with several inner panels in a column or row, use [Split panel](/docs/components/split-panel/).

## Usage

### Padding

The most basic use is to add padding around your content. The preferred `paddingSize` options are `none`, `s`, `m` (default) and `l`.

<!-- eui-story id="layout-euipanel--padding" label="Panel padding" height="92" controls="paddingSize" -->

### Shadow and border

`hasBorder` and `hasShadow` only apply to `color="plain"` or `"transparent"`. `hasShadow` only applies when `color="plain"` and `hasBorder={false}`. Be careful not to use too many [nested panels](#nesting-panels) with these settings.

<!-- eui-story id="layout-euipanel--with-shadow" label="Panel with shadow" height="76" controls="hasBorder,hasShadow" -->

:::{warning} Allowed combinations depend on the theme
Which mix of `color`, `hasBorder` and `hasShadow` works depends on the current theme. For instance, only plain or transparent panels can have a border or a shadow, and the default theme doesn't allow `hasBorder` together with `hasShadow`. In high contrast mode, shadows are off.
:::

### Colors and corners

Use `color` to add background shading to a panel, which helps show the container in context. Use color sparingly. Set `borderRadius="none"` to remove the rounded corners, depending on where you place the panel.

<!-- eui-story id="layout-euipanel--color-and-corners" label="Panel color and corners" height="76" controls="color,borderRadius" -->

### Growing height

A panel in an `EuiFlexItem` always grows its height to match the item. This is useful for rows of panels. Set `grow={false}` to turn this off.

<!-- eui-story id="layout-euipanel--grow" label="EuiPanel nested" height="160" width="768" -->

## Guidelines

### Nesting panels

Panels are a basic building block with many styles. They help segment and group content. As layouts grow, nesting panels becomes necessary, and it can be hard to decide which style combinations work in a panel stack. The guidelines below reduce those choices.

### Nesting three or more panels

If the same panel style is used across several nested panels, the hierarchy is confusing and panels lose their value. There is no fixed order of styles. Varying the styles guides the user through the relationship of the content.

<!-- eui-do id="layout-euipanel--nesting" text="Break up stacked panel styles with different style combinations." height="172" -->

<!-- eui-dont id="layout-euipanel--nested-panels-same-style" text="Too many of same panel style in a stack of panels (3+ deep) isn't helpful." height="172" -->

### Do not overuse panels

It is easy to think that everything needs a panel. Think about why you need one, and whether too many elements are competing for attention.

<!-- eui-do id="layout-euipanel--reserved-panel" text="Reserve panels for drawing attention to certain elements." height="172" -->

<!-- eui-do id="layout-euipanel--containment-only-panel" text="Remove panel styles but keep the component purely for containment." height="164" -->

### Limit the use of shadows

Shadows draw focus to a single layer of a page. When everything has a shadow, it is too noisy. Use shadows sparingly, ideally at the top or bottom of the stack.

<!-- eui-do id="layout-euipanel--single-shadow-layer" text="Minimize shadows within a panel stack by removing the shadows from all but a single layer." height="172" -->

<!-- eui-dont id="layout-euipanel--stacked-shadows" text="Stacking multiple shadowed panels is too noisy." height="172" -->

### Sibling panels

When sibling panels have the same meaning and interaction, like cards, keep them visually similar. You can also use panels to separate main content from aside content. Then give the main content visual prominence.

<!-- eui-do id="layout-euipanel--sibling-cards" text="Use the same styles for cards in a row." height="240" width="768" -->

<!-- eui-do id="layout-euipanel--main-and-aside-panels" text="Only emphasize the main content panel." height="140" width="768" -->

## API

<!-- eui-api definitions="EuiPanel:panel/panel" -->

## Related guidance

- [Split panel](/docs/components/split-panel/)
