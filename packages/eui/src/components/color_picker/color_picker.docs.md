---
title: Color picker
description: 'Let users enter or pick a color with a text input, swatches and a gradient map.'
docs_path: color-picker
---

# Color picker

`EuiColorPicker` is a color input with text entry, swatches and a spatial (HSV) picker. Text entry accepts hex and RGB(a).

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation" label="EuiColorPicker" height="320" controls="display,showAlpha" -->

## Types

By default the picker opens from a text input. Use `display="inline"` to show the picker without an input or popover. `button` is ignored in this case.

Use `mode="swatch"` to show only swatches, or `mode="picker"` to show only the gradient map and hue slider.

## Usage

### Value and errors

Use `useColorPickerState` to hold the color and its validation `errors`. Pass `errors` to `isInvalid` and to the `EuiFormRow` `error`.

The picker works inside modals, popovers and form rows.

### Output format

`format` sets the output format of hue and saturation selection: `hex` or `rgba`. It does not limit what users can type. By default the last entered format is used. The output returns both hex and RGBa values.

### Swatches

`swatches` replaces the default ten color blind safe colors. Use hex or RGBa values. Swatches and the `color` value always show the color as authored.

### Alpha

`showAlpha` adds an opacity range slider and allows an alpha channel.

### Empty values

`placeholder` gives meaning to an empty value. `isClearable` lets users clear it. An empty value is not an error, so the example below only sets `isInvalid` when there is a color and an error.

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation-empty-value" label="EuiColorPicker empty value" height="400" -->

### Secondary input

`secondaryInputDisplay` shows a second color input at the `top` or `bottom`.

## Guidelines

### Custom button

With a custom `button`, add proper button markup and an accessible name, for example `aria-label`. `button` is only available in `EuiColorPicker`, not in the color palette picker.

The example below uses a swatch as the trigger.

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation-custom-button" label="EuiColorPicker custom button" height="400" -->

## API

<!-- eui-api definitions="EuiColorPicker:color_picker/color_picker" -->

## Related guidance

- [Color palette picker](/docs/components/color-palette-picker/)
