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

<!-- eui-story id="forms-euirange--basic" label="EuiRange" height="68" controls="compressed,disabled,showLabels" -->

## Types

For a lower and an upper value, use [dual range](/docs/components/dual-range/). For an exact value, use [field number](/docs/components/field-number/).

## Usage

### Required props

- `min` and `max`: set the range values.
- `step`: not required, because the default is `1`.
- `value` and `onChange`.

### Optional props

- `showLabels`: shows the min and max labels. It is optional, but add it to state the range to the user explicitly.
- `showValue`: shows a tooltip-style indicator of the selected value. Add `valuePrepend` and `valueAppend` to bookend the value with custom content.
- `showRange`: shows a thickened line from the minimum value to the selected value.

<!-- eui-story id="forms-euirange--value-with-unit" label="EuiRange value tooltip" height="68" -->

### Inputs

`showInput` appends the range slider with a number input. Use it when users need to enter a precise value.

Pass empty strings as `value` to let the input be blank. The handle then sits at the minimum.

<!-- eui-story id="forms-euirange--with-input" label="EuiRange input" height="68" -->

### Inputs with range in a dropdown

Pass `showInput="inputWithPopover"` instead of a boolean to show only the input. When the user interacts with the input, a dropdown shows the slider.

<!-- eui-story id="forms-euirange--popover-input" label="EuiRange input popover" height="320" -->

### Tick marks

Set `showTicks` to show clickable tick marks and labels at a given interval. By default the interval follows `step`. Pass a number to `tickInterval` to set another interval without changing the steps the range allows.

<!-- eui-story id="forms-euirange--tick-marks" label="EuiRange tick marks" height="68" -->

For fully custom ticks, pass `ticks`: an array of objects with a `value` and a `label`. The `value` must be within `min` and `max` and match the sequence of steps. The label can be any node.

Tick labels can improve accessibility. A string label is read to screen readers together with the value. Use `accessibleLabel` on a tick for more explicit screen reader text.

:::{warning} Minimum of 5px width per tick allowed
If the width per tick is 5px or less, the range errors. Below 20px it logs a warning. Test at multiple screen widths, or use `useIsWithinBreakpoints` to reduce the tick interval responsively.
:::

#### Custom responsive tick interval

Pass the result of `useIsWithinBreakpoints` to `tickInterval` to show fewer ticks on small screens, for example `25` on `xs` and `s` and `20` otherwise.

<!-- eui-story id="forms-euirange--responsive-tick-interval" label="EuiRange responsive tick interval" height="68" -->

#### Non-linear intervals

Tick labels don't need to follow a linear scale. The example labels evenly spaced ticks with memory sizes that double, and gives each one an `accessibleLabel`.

<!-- eui-story id="forms-euirange--labeled-ticks" label="EuiRange ticks" height="68" -->

### Levels

`levels` shows colored indicators for intervals. Pass an array of objects with `min`, `max` and `color`. Each level must be within `min` and `max` of the range. Color is `primary`, `success`, `warning`, `danger` or any valid CSS color, such as `"#ff0000"` or `"red"`.

<!-- eui-story id="forms-euirange--recommended-levels" label="EuiRange levels" height="88" -->

### Width and state

Use `fullWidth` to fill the container and `disabled` to disable the range and its inputs.

<!-- eui-story id="forms-euirange--full-width" label="EuiRange full width" height="68" controls="disabled,fullWidth" -->

## Guidelines

### Labels

Add `aria-label` or a visible label.

### Levels

With `levels`, set `aria-describedby` to the id of an `EuiFormHelpText` that explains them.

## API

<!-- eui-api definitions="EuiRange:form/range/range" -->

## Related guidance

- [Dual range](/docs/components/dual-range/)
- [Field number](/docs/components/field-number/)
