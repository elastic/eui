---
title: Color picker
description: 'Let users enter or pick a color with a text input, swatches and a gradient map.'
docs_path: color-picker
---

# Color picker

`EuiColorPicker` is a color input with text entry, swatches and a spatial (HSV) picker. Text entry accepts hex and RGB(a). The output returns both hex and RGBa values.

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation" label="EuiColorPicker" height="320" -->

## Usage

- Use `useColorPickerState` to hold the color and its validation `errors`. Pass `errors` to `isInvalid` and to the `EuiFormRow` `error`.
- `format` sets the output format of hue and saturation selection: `hex` or `rgba`. It does not limit what users can type. By default the last entered format is used.
- Swatches and the `color` value always show the color as authored.
- `showAlpha` adds an opacity range slider and allows an alpha channel.
- `swatches` replaces the default ten color blind safe colors. Use hex or RGBa values.
- `mode="swatch"` shows only swatches. `mode="picker"` shows only the gradient map and hue slider.
- `placeholder` gives meaning to an empty value. `isClearable` lets users clear it.
- `display="inline"` shows the picker without an input or popover. `button` is ignored in this case.
- `secondaryInputDisplay` shows a second color input at the `top` or `bottom`.
- The picker works inside modals, popovers and form rows.

## Guidelines

- With a custom `button`, add proper button markup and an accessible name (for example `aria-label`).
- `button` is only available in `EuiColorPicker`.

## API

<!-- eui-api definitions="EuiColorPicker:color_picker/color_picker" -->

## Related guidance

- [Color palette picker](/docs/components/color-palette-picker/)
