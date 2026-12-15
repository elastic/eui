---
title: Radio
description: 'A single radio button. Several radios with the same name let users choose one option.'
docs_path: radio
---

# Radio

`EuiRadio` renders a single `<input type="radio">`. Use radios to let users choose one option out of a short list.

<!-- eui-story id="forms-euiradio--basic" label="EuiRadio" height="76" controls="disabled" -->

## Types

`EuiRadio` is one button that you control yourself. If the options come from data, use [radio group](/docs/components/radio-group/), which generates the radios for you.

## Usage

### Grouping radios

Give all radios in a list the same `name` to establish a group. Selecting one then deselects the others. Control each radio with `checked` and `onChange`.

### Labels

Pass a `label`. It enlarges the clickable area, and screen readers read it when the radio is focused.

### Disabled

Use `disabled` for unavailable options. `EuiRadio` has no `compressed` prop. For dense layouts, use `compressed` on [radio group](/docs/components/radio-group/).

## Guidelines

### Choosing radios

Radios suit a list of more than 2 options, and usually no more than 6. For longer lists, use a [dropdown selection component](/docs/patterns/selection-controls/). To switch a setting on or off, use a [switch](/docs/components/switch/).

### Labels and legends

Wording rules for radio labels and legends, such as short labels and sentence case, are in [radio group guidelines](/docs/components/radio-group/#labels).

## API

<!-- eui-api definitions="EuiRadio:form/radio/radio" -->

## Related guidance

- [Radio group](/docs/components/radio-group/)
- [Switch](/docs/components/switch/)
- [Selection component comparison](/docs/patterns/selection-controls/)
