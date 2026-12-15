---
title: Color palette picker
description: 'A select for choosing a color palette to apply to data visualizations like maps and charts.'
docs_path: color-palette-picker
---

# Color palette picker

`EuiColorPalettePicker` lets users select a palette for data visualizations like maps and charts. It opens a popover with the palette options.

<!-- eui-story id="forms-euicolorpalettepicker-euicolorpalettepicker--basic" label="EuiColorPalettePicker" height="320" controls="compressed,fullWidth,selectionDisplay" -->

## Types

### Color palette picker

Use `EuiColorPalettePicker` to select palettes to apply colors to data visualizations like maps and charts.

### Palette types

Set `type` on each palette. Use `fixed` for categorical data and `gradient` for continuous data. Use `text` for a plain text option, such as a custom palette. A `text` palette needs a `title` and takes no `append`.

<!-- eui-story id="forms-euicolorpalettepicker-euicolorpalettepicker--palette-types" label="EuiColorPalettePicker palette types" height="320" -->

### Color palette display

`EuiColorPaletteDisplay` shows the palette in use for a data visualization. It takes a `palette` and a `type`, with the same meaning as in the picker. To let users apply a palette, use the picker instead.

## Usage

### Palettes

Use `palettes` to pass your palettes. Each palette is an object with a `value`, a `title`, a `palette` and a `type`. `palette` is an array of color strings, or an array of color stops in the form `{ stop: number, color: string }`. The stops must be numbers in an ordered range.

### Appended titles

Each palette, except `text` palettes, can use `append` to add an element to the right of its title.

<!-- eui-story id="forms-euicolorpalettepicker-euicolorpalettepicker--with-append" label="EuiColorPalettePicker appended title" height="320" -->

### Selection display

By default the selected item shows its palette. Use `selectionDisplay="title"` to show the selected item as its title instead.

### Form control props

The picker extends `EuiSuperSelect`, so like other form controls it takes `prepend` and `append` (around the control, not the palette `append`), `compressed` and `fullWidth`.

### Showing the palette in use

Use `EuiColorPaletteDisplay` with `type="fixed"` (the default) for individual color blocks, or `type="gradient"` for colors that fade into each other. Pass either an array of colors or color stops. `size` sets the height: `xs`, `s` (the default) or `m`.

<!-- eui-story id="forms-euicolorpalettepicker-euicolorpalettedisplay--types" label="EuiColorPaletteDisplay" height="220" -->

## API

<!-- eui-api definitions="EuiColorPalettePicker:color_picker/color_palette_picker/color_palette_picker" -->

## Related guidance

- [Color picker](/docs/components/color-picker/)
