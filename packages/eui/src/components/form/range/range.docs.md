---
title: Range
description: 'A slider to pick a value within a range. Use it when the exact value does not matter.'
docs_path: range
---

# Range

`EuiRange` is a slider for choosing one value between `min` and `max`.

:::{tip} Understanding precision
Use a range only when the precise value is not important. If it matters, add the `showInput` prop or use `EuiFieldNumber` instead.
:::

<!-- eui-story id="forms-euirange--documentation" label="EuiRange" height="68" controls="compressed,disabled,showLabels" -->

## Types

For a lower and an upper value, use [dual range](/docs/components/dual-range/). For an exact value, use [field number](/docs/components/field-number/).

## Usage

### Values and steps

Set `min`, `max`, `value` and `onChange`. `step` defaults to `1`. Pass empty strings as `value` to show blank inputs. The handles then sit at the minimum.

### Labels and value display

Set `showLabels` to state the range to the user. `showValue` shows a tooltip with the selected value. Use `valuePrepend` and `valueAppend` to add content around it. `showRange` draws a thick line from the minimum to the selected value.

<!-- eui-story id="forms-euirange--documentation-value-tooltip" label="EuiRange value tooltip" height="68" -->

### Number input

`showInput` adds a number input. Use `showInput="inputWithPopover"` to show the input first and the slider in a dropdown on interaction.

<!-- eui-story id="forms-euirange--documentation-input-popover" label="EuiRange input popover" height="320" -->

### Ticks

`showTicks` shows clickable ticks at the `step` interval. Set `tickInterval` for a different interval, or pass `ticks` with a `value` and `label` for each.

:::{warning} Minimum of 5px width per tick allowed
If the width per tick is 5px or less, the range errors. Below 20px it logs a warning. Test at multiple screen widths, or use `useIsWithinBreakpoints` to reduce the tick interval responsively.
:::

### Levels

`levels` shows colored intervals with `min`, `max` and `color`. Color is `primary`, `success`, `warning`, `danger` or any CSS color.

### Width and state

Use `fullWidth` and `disabled` as needed.

## Guidelines

### Labels

Add `aria-label` or a visible label. Tick labels help accessibility. A string label is read with the value. Use `accessibleLabel` on a tick for more explicit screen reader text.

### Levels

With `levels`, set `aria-describedby` to the id of an `EuiFormHelpText` that explains them.

## API

<!-- eui-api definitions="EuiRange:form/range/range" -->

## Related guidance

- [Dual range](/docs/components/dual-range/)
- [Field number](/docs/components/field-number/)
