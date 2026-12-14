---
title: Input popover
description: 'A popover attached to a form input.'
docs_path: input-popover
---

# Input popover

`EuiInputPopover` is a popover for form elements. The panel is attached to the input and matches its width.

<!-- eui-story id="layout-euiinputpopover--documentation" label="EuiInputPopover" height="200" controls="anchorPosition,fullWidth" -->

## Usage

Pass the form element as `input`. Your app decides which events open and close the popover.

Set `panelMinWidth` to change the minimum panel width.

Add key handlers that fit your input type. A text input can open the popover on the down key. A number input cannot, because it uses that key natively.

The popover keeps a natural tab order.

:::{note}
Popovers must not open on hover or focus events.
:::

## API

<!-- eui-api definitions="EuiInputPopover:popover/input_popover" -->

## Related guidance

- [Popover](/docs/components/popover/)
