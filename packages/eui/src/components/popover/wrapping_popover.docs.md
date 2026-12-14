---
title: Wrapping popover
description: 'A popover anchored to an existing DOM element.'
docs_path: wrapping-popover
---

# Wrapping popover

`EuiWrappingPopover` is a popover that takes any existing DOM element as its `button` prop. Use it when the trigger is not a React element you render with the popover.

<!-- eui-story id="layout-euiwrappingpopover--documentation" label="EuiWrappingPopover" height="320" -->

## Usage

Pass the anchor element as `button`. It must exist when the popover renders.

Toggle the popover with `isOpen` and `closePopover`, as with `EuiPopover`.

Add click listeners to the anchor yourself. Remove them on cleanup.

## API

<!-- eui-api definitions="EuiWrappingPopover:popover/wrapping_popover" -->

## Related guidance

- [Popover](/docs/components/popover/)
