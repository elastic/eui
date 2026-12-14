---
title: Dual range
description: 'A slider with two handles to pick a lower and an upper value.'
docs_path: dual-range
---

# Dual range

`EuiDualRange` is a slider for choosing a lower and an upper value.

:::{tip} Understanding precision
Use it only when the precise value is not considered important. If it does matter, add the `showInput` prop or use `EuiFieldNumber` instead.
:::

<!-- eui-story id="forms-euidualrange--documentation" label="EuiDualRange" height="68" controls="compressed,disabled,showLabels" -->

## Usage

### Values

Set `min`, `max`, `value` and `onChange`. `value` is a `[lower, upper]` array. It takes most of the same props as `EuiRange`. `showRange` is on by default. `showValue` is not available.

### Dragging

Set `isDraggable` to let users drag the highlighted area between the handles.

<!-- eui-story id="forms-euidualrange--documentation-draggable" label="EuiDualRange draggable" height="68" -->

### Precise values

Use `showInput` for precise values. Set `minInputProps` and `maxInputProps` with an `aria-label` for each input. Use `showInput="inputWithPopover"` to show the inputs first and the slider in a dropdown on interaction.

### Ticks and levels

`showTicks`, `tickInterval`, `ticks` and `levels` work as in `EuiRange`.

:::{warning} Minimum of 5px width per tick allowed
If the width per tick is 5px or less, the range errors. Test at multiple screen widths, or use `useIsWithinBreakpoints` to reduce the tick interval responsively.
:::

## Guidelines

:::{note} Retrieving field values
Two-value `input[type=range]` elements are not part of HTML5, so `EuiDualRange` has no native `value` for forms. Use the `onChange` prop to get the upper and lower values. The native inputs validate `step` and range limits. With `showInput`, they can be used as form values. Otherwise, store the values in `input[type=hidden]`.
:::

Add `aria-label` or a visible label.

## API

<!-- eui-api definitions="EuiDualRange:form/range/dual_range" -->

## Related guidance

- [Range](/docs/components/range/)
- [Field number](/docs/components/field-number/)
