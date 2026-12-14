---
title: Input popover
description: 'A popover attached to a form input.'
docs_path: input-popover
---

# Input popover

`EuiInputPopover` is a popover for form elements. The panel is attached to the input and matches its width.

<!-- eui-story id="layout-euiinputpopover--documentation" label="EuiInputPopover" height="200" controls="anchorPosition,fullWidth" -->

## Usage

### Attached to the input

`EuiInputPopover` is a specialized popover for form elements. Pass the form element as `input`. The panel is "attached" to the input, with no arrow, and tries to match the width of the input.

If the input is too narrow for the content, set `panelMinWidth` to a minimum panel width based on the popover content. The panel resizes with the input, for example a resizable textarea, but not below that value.

By default the input is limited to the standard form max width. Set `fullWidth` to let it fill its container.

### Opening and closing

Your app controls which events open and close the popover, with `isOpen` and `closePopover`. Keep a natural tab order from the input to the popover content.

Some keyboard behavior is assumed, but you should add key handlers that fit your input type. A `type="text"` input can use the down key to open the popover. A `type="number"` input cannot, because it uses that key natively.

### Anchor position

`anchorPosition` aligns the panel below the input: `downLeft` (default), `downCenter` or `downRight`.

### Closing on scroll

Set `closeOnScroll` to close the popover when the page scrolls.

## Guidelines

:::{note}
Popovers must not open on hover or focus events.
:::

## API

<!-- eui-api definitions="EuiInputPopover:popover/input_popover" -->

## Related guidance

- [Popover](/docs/components/popover/)
