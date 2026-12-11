---
title: Popover
description: 'A temporary panel that holds controls or options behind a clickable element.'
docs_path: popover
---

# Popover

`EuiPopover` hides controls or options behind a clickable element. Keep popover tasks simple and narrowly focused.

<!-- eui-story id="layout-euipopover-euipopover--documentation" label="EuiPopover" height="320" -->

## Usage

- Your app controls visibility with `isOpen` and `closePopover`. The popover also closes on outside clicks.
- Save work done in a popover automatically, because an outside click closes it.
- Set `anchorPosition` to place the panel. The position updates based on the available screen space.
- Set `panelPaddingSize` to change the panel padding. It also applies to `EuiPopoverTitle` and `EuiPopoverFooter`. Both accept their own `paddingSize`.
- Anchors default to `display: inline-block`. Set `display="block"` to change this.
- Set `repositionOnScroll` for anchors that use `position: fixed`.
- Pass a React or DOM element to `container` to keep the popover inside it.
- Use `initialFocus` to focus a child element when the popover opens. Pick a target that makes sense on its own.
- Use `focusTrapProps` to customize outside click behavior, for example to keep the popover open while a confirmation modal is shown.
- `ownFocus={false}` removes the focus trap. This makes keyboard and screen reader navigation harder.
- Add `EuiPopoverTitle` for a title and `EuiPopoverFooter` for captions or call to action buttons. Nest them inside the popover content.

## Guidelines

- Anchor the trigger to an element that accepts keyboard focus.
- Open popovers with a click handler. Do not open them on hover or focus.
- Avoid a popover that opens another popover. Use `EuiContextMenu` to swap the panel content instead.

## API

<!-- eui-api definitions="EuiPopover:popover/popover,EuiPopoverTitle:popover/popover_title,EuiPopoverFooter:popover/popover_footer" -->

## Related guidance

- [Input popover](/docs/components/input-popover/)
- [Wrapping popover](/docs/components/wrapping-popover/)
- [Tooltip](/docs/components/tooltip/)
- [Context menu](/docs/components/context-menu/)
