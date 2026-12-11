---
title: Radio
description: 'A single radio button. Several radios with the same name let users choose one option.'
docs_path: radio
---

# Radio

`EuiRadio` renders an `<input type="radio">`. Use it to let users choose one option out of a list.

<!-- eui-story id="forms-euiradio--documentation" label="EuiRadio" height="76" -->

## Usage

- Give all radios in a list the same `name`. Selecting one then deselects the others.
- Control each radio with `checked` and `onChange`.
- Pass a `label`. It enlarges the click area and screen readers read it on focus.
- Use `compressed` for dense layouts and `disabled` for unavailable options.
- To generate a list of radios from data, use `EuiRadioGroup`.

## Guidelines

- Use radios for more than 2 options, and usually no more than 6.
- For longer lists, use a dropdown selection component.
- To switch a setting on or off, use a switch.

## API

<!-- eui-api definitions="EuiRadio:form/radio/radio" -->

## Related guidance

- [Radio group](/docs/components/radio-group/)
- [Switch](/docs/components/switch/)
- [Selection component comparison](/docs/components/forms/selection/overview/)
