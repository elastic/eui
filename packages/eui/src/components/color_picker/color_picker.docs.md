---
title: Color picker
description: 'Let users enter or pick a color with a text input, swatches and a gradient map.'
docs_path: color-picker
---

# Color picker

`EuiColorPicker` is a color input with text entry, swatches and a spatial (HSV) picker. Text entry accepts hex and RGB(a).

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation" label="EuiColorPicker" height="320" controls="display,showAlpha" -->

## Types

`EuiColorPicker` is a color input component that allows multiple methods of entry and selection. Direct text entry matches hexadecimal (hex) and RGB(a) colors, and the output returns both hex and RGBa values. Spatial selection involves HSV manipulation, which is converted to hex.

Swatches let consumers predefine preferred or suggested choices. Swatches must also be entered in hex or RGBa format.

### Default

By default the picker opens from a text input and shows both the swatches and the gradient map.

### Inline

Set `display="inline"` to show the picker without an input or popover. `button` is ignored in this case.

### Limited selection modes

By default, both swatch selection and the gradient color map are rendered. Use `mode="swatch"` for swatch-only selection, or `mode="picker"` for the gradient map and hue slider without swatches.

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation-modes" label="EuiColorPicker modes" height="400" -->

### Color palette picker and display

To select a palette for data visualizations, see [color palette picker](/docs/components/color-palette-picker/).

## Usage

### Value and errors

Use `useColorPickerState` to hold the color and its validation `errors`. Pass `errors` to `isInvalid` and to the `EuiFormRow` `error`.

### Format selection

`format` sets the output format of hue and saturation selection: `hex` or `rgba`. It does not limit the format of text input the picker allows. It tries to keep consistency during HSV selection. By default the picker uses the format of the last input value.

Swatches always show the "as-authored" color value, as does the value passed through `color`.

In the example below, notice how hue and saturation selection behave differently in each picker.

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation-format" label="EuiColorPicker format" height="400" -->

### Alpha channel (opacity) selection

To allow color opacity through an alpha channel, set `showAlpha`. This also shows a range slider for manual opacity updates. Swatches can carry opacity too, for example `#54B39940` in hex or `211, 96, 134, 0.5` in RGBa.

### Custom color swatches

By default the swatches are the ten color blind safe visualization colors. Pass your own color set with `swatches`.

### Empty state

When an "empty" color picker has a meaning other than a transparent color, use `placeholder` to provide context. To make removing the selection and returning to the default state easier, set `isClearable`.

An empty value is not an error, so the example below only sets `isInvalid` when there is a color and an error.

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation-empty-value" label="EuiColorPicker empty value" height="400" -->

### Custom button

Use `button` to replace the text input with a custom trigger. Use `secondaryInputDisplay` to show a secondary or alternative color value input at the `top` or `bottom`. Both are only available in `EuiColorPicker`.

<!-- eui-story id="forms-euicolorpicker-euicolorpicker--documentation-custom-button" label="EuiColorPicker custom button" height="400" -->

### Containers

The picker works in portal containers, and its popover positions correctly in nested contexts such as modals, popovers and form rows.

### Form control props

`EuiColorPicker` also takes the common form control options: `prepend` and `append` (shown only when `display` is `default`), `compressed`, `fullWidth`, `isClearable`, `disabled` and `readOnly`.

## Guidelines

### Custom button

With a custom `button`, add proper button markup and an accessible name, for example `aria-label`.

## API

<!-- eui-api definitions="EuiColorPicker:color_picker/color_picker" -->

## Related guidance

- [Color palette picker](/docs/components/color-palette-picker/)
