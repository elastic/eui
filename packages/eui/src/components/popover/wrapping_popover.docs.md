---
title: Wrapping popover
description: 'A popover anchored to an existing DOM element.'
docs_path: wrapping-popover
---

# Wrapping popover

`EuiWrappingPopover` is a popover that takes any existing DOM element as its `button` prop. Use it when the trigger is not a React element you render with the popover.

<!-- eui-story id="layout-euiwrappingpopover--documentation" label="EuiWrappingPopover" height="320" -->

## Usage

### Anchoring to a DOM element

Pass the existing DOM element as `button`. It must exist when the popover renders. For example, keep the element in state with a ref callback, and render the popover once it is set.

The popover content is normal JSX. The popover is positioned next to the anchor, not where it is rendered in the React tree.

### Opening and closing

Toggle the popover with `isOpen` and `closePopover`, as with `EuiPopover`. Add the click listener to the anchor element yourself, and remove it when the component unmounts.

## Guidelines

`EuiWrappingPopover` follows the same rules as `EuiPopover`. See [Popover guidelines](/docs/components/popover/#guidelines) for the accessibility requirements.

## API

<!-- eui-api definitions="EuiWrappingPopover:popover/wrapping_popover" -->

## Related guidance

- [Popover](/docs/components/popover/)
