---
title: Radio
description: 'A single radio button. Several radios with the same name let users choose one option.'
docs_path: radio
---

# Radio

`EuiRadio` renders a single `<input type="radio">`. Use radios to let users choose one option out of a short list.

<!-- eui-story id="forms-euiradio--documentation" label="EuiRadio" height="76" controls="disabled" -->

## Types

`EuiRadio` is one button that you control yourself. If the options come from data, use [radio group](/docs/components/radio-group/), which generates the radios for you.

## Usage

### Grouping radios

Give all radios in a list the same `name`. Selecting one then deselects the others. Control each radio with `checked` and `onChange`.

### Labels and disabled options

Pass a `label`. It enlarges the click area and screen readers read it on focus. Use `compressed` for dense layouts and `disabled` for unavailable options.

## Guidelines

Use radios for more than 2 options, and usually no more than 6. For longer lists, use a dropdown selection component. To switch a setting on or off, use a switch.

## API

<!-- eui-api definitions="EuiRadio:form/radio/radio" -->

## Related guidance

- [Radio group](/docs/components/radio-group/)
- [Switch](/docs/components/switch/)
- [Selection component comparison](/docs/patterns/selection-controls/)
