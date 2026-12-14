---
title: Color palette picker
description: 'A select for choosing a color palette to apply to data visualizations like maps and charts.'
docs_path: color-palette-picker
---

# Color palette picker

`EuiColorPalettePicker` lets users select a palette for data visualizations like maps and charts. It opens a popover with the palette options.

<!-- eui-story id="forms-euicolorpalettepicker-euicolorpalettepicker--documentation" label="EuiColorPalettePicker" height="320" controls="compressed,fullWidth,selectionDisplay" -->

## Types

Set `type` on each palette. Use `fixed` for categorical data and `gradient` for continuous data. Use `text` for a plain text option, such as a custom palette. A `text` palette takes no `palette` or `append`.

## Usage

### Palettes

Pass `palettes` as objects with a `value`, `title`, `palette` and `type`. `palette` is an array of color strings or `{ stop, color }` objects.

### Titles and selection

Use `append` on a palette to add an element to the right of its title.

Use `selectionDisplay="title"` to show the selected item as its title instead of its palette.

### Showing the palette in use

Use `EuiColorPaletteDisplay` to show the palette in use. It takes `palette` and `type`. Use the picker to let users apply one.

## API

<!-- eui-api definitions="EuiColorPalettePicker:color_picker/color_palette_picker/color_palette_picker" -->

## Related guidance

- [Color picker](/docs/components/color-picker/)
