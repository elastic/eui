---
title: Color palette picker
description: 'A select for choosing a color palette to apply to data visualizations like maps and charts.'
docs_path: color-palette-picker
---

# Color palette picker

`EuiColorPalettePicker` lets users select a palette for data visualizations like maps and charts. It opens a popover with the palette options.

<!-- eui-story id="forms-euicolorpalettepicker-euicolorpalettepicker--documentation" label="EuiColorPalettePicker" height="320" -->

## Usage

- Pass `palettes` as objects with a `value`, `title`, `palette` and `type`. `palette` is an array of color strings or `{ stop, color }` objects.
- Use `type="fixed"` for categorical data and `type="gradient"` for continuous data.
- Use `type="text"` for a plain text option, such as a custom palette. It takes no `palette` or `append`.
- Use `append` on a palette to add an element to the right of its title.
- Use `selectionDisplay="title"` to show the selected item as its title instead of its palette.
- Use `EuiColorPaletteDisplay` to show the palette in use. It takes `palette` and `type`. Use the picker to let users apply one.

## API

<!-- eui-api definitions="EuiColorPalettePicker:color_picker/color_palette_picker/color_palette_picker" -->

## Related guidance

- [Color picker](/docs/components/color-picker/)
