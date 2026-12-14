---
title: Popover
description: 'A temporary panel that holds controls or options behind a clickable element.'
docs_path: popover
---

# Popover

`EuiPopover` hides controls or options behind a clickable element. Keep popover tasks simple and narrowly focused.

<!-- eui-story id="layout-euipopover-euipopover--documentation" label="EuiPopover" height="320" controls="anchorPosition,panelPaddingSize" -->

## Types

`EuiPopover` is the standard popover. Use `EuiInputPopover` when the popover is attached to a form input, and `EuiWrappingPopover` when the anchor is an existing DOM element. `EuiPopoverTitle` and `EuiPopoverFooter` add a title and a footer. Nest them inside the popover content.

## Usage

### Visibility

Your app controls visibility with `isOpen` and `closePopover`. The popover also closes on outside clicks, so save any work in it first.

### Position and size

Set `anchorPosition` to place the panel. The position updates based on the available screen space. Set `panelPaddingSize` to change the panel padding. It also applies to `EuiPopoverTitle` and `EuiPopoverFooter`, which accept their own `paddingSize`.

Anchors use `display: inline-block` by default. Set `display="block"` to change this. For anchors with `position: fixed`, set `repositionOnScroll`. To keep the popover inside a container, pass a React or DOM element to `container`.

### Focus

Use `initialFocus` to focus a child element when the popover opens. Pick a target that makes sense on its own.

Use `focusTrapProps` to customize outside click behavior. For example, keep the popover open while a confirmation modal is shown.

`ownFocus={false}` removes the focus trap. This makes keyboard and screen reader navigation harder.

## Guidelines

Anchor the trigger to an element that accepts keyboard focus.

Open popovers with a click. Do not open them on hover or focus.

Avoid a popover that opens another popover. Use `EuiContextMenu` to swap the panel content instead.

## API

<!-- eui-api definitions="EuiPopover:popover/popover,EuiPopoverTitle:popover/popover_title,EuiPopoverFooter:popover/popover_footer" -->

## Related guidance

- [Input popover](/docs/components/input-popover/)
- [Wrapping popover](/docs/components/wrapping-popover/)
- [Tooltip](/docs/components/tooltip/)
- [Context menu](/docs/components/context-menu/)
