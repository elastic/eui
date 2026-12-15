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

<!-- eui-story id="forms-euidualrange--basic" label="EuiDualRange" height="68" controls="compressed,disabled,showLabels" -->

## Usage

### Values

Set `min`, `max`, `value` and `onChange`. `value` is a `[lower, upper]` array.

`EuiDualRange` accepts almost all the props of `EuiRange`. `showRange` is on by default, and `showValue` is not available because tooltips don't fit when there are two.

### Dragging

Set `isDraggable` to let users drag the highlighted area between the handles.

<!-- eui-story id="forms-euidualrange--draggable" label="EuiDualRange draggable" height="68" -->

### Inputs

Use `showInput` for precise values. It adds number inputs on both sides of the slider. Set `minInputProps` and `maxInputProps` with an `aria-label` for each input.

Pass empty strings as the `value` to let the inputs be blank. The handles then sit at the minimum and maximum positions.

<!-- eui-story id="forms-euidualrange--accessible-inputs" label="EuiDualRange input" height="68" -->

### Inputs with range in a dropdown

Pass `showInput="inputWithPopover"` to show only the inputs. When the user interacts with them, a dropdown shows the slider.

<!-- eui-story id="forms-euidualrange--input-with-dropdown" label="EuiDualRange input with dropdown" height="68" -->

### Tick marks

`showTicks`, `tickInterval` and `ticks` work as in [`EuiRange`](/docs/components/range/#tick-marks).

<!-- eui-story id="forms-euidualrange--tick-marks" label="EuiDualRange tick marks" height="68" -->

:::{warning} Minimum of 5px width per tick allowed
If the width per tick is 5px or less, the range errors. Test at multiple screen widths, or use `useIsWithinBreakpoints` to reduce the tick interval responsively.
:::

### Levels

`levels` works as in [`EuiRange`](/docs/components/range/#levels). Set `aria-describedby` to the id of an `EuiFormHelpText` that explains them.

<!-- eui-story id="forms-euidualrange--with-levels" label="EuiDualRange levels" height="68" -->

### Width and state

Use `fullWidth` and `disabled` as needed.

<!-- eui-story id="forms-euidualrange--full-width" label="EuiDualRange full width" height="68" -->

## Guidelines

:::{note} Retrieving field values
Two-value `input[type=range]` elements are not part of HTML5, so `EuiDualRange` has no native `value` for forms. Use the `onChange` prop to get the upper and lower values. The native inputs validate `step` and range limits. With `showInput`, they can be used as form values. Otherwise, store the values in `input[type=hidden]`.
:::

### Labels

Add `aria-label` or a visible label.

## API

<!-- eui-api definitions="EuiDualRange:form/range/dual_range" -->

## Related guidance

- [Range](/docs/components/range/)
- [Field number](/docs/components/field-number/)
