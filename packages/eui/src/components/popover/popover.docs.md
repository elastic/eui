---
title: Popover
description: 'A temporary panel that holds controls or options behind a clickable element.'
docs_path: popover
---

# Popover

`EuiPopover` hides controls or options behind a clickable element. Keep popover tasks simple and narrowly focused.

<!-- eui-story id="layout-euipopover-euipopover--basic" label="EuiPopover" height="320" controls="anchorPosition,panelPaddingSize" -->

## Types

`EuiPopover` is the standard popover. Use [Input popover](/docs/components/input-popover/) (`EuiInputPopover`) when the popover is attached to a form input, and [Wrapping popover](/docs/components/wrapping-popover/) (`EuiWrappingPopover`) when the anchor is an existing DOM element. `EuiPopoverTitle` and `EuiPopoverFooter` add a title and a footer.

## Usage

### Visibility

Your app controls visibility with `isOpen` and `closePopover`. The popover also closes when the user clicks outside of its bounds, so all work done in a popover should be saved automatically.

### Anchor position

`anchorPosition` sets the alignment and arrow of the popover. The position updates based on the available screen space.

- The first word says where the popover appears relative to the button: `up`, `down`, `left` or `right`.
- The second word says where the gravity or pin position is relative to the popover: `Left`, `Center` and `Right` for `up` and `down`, `Up`, `Center` and `Down` for `left` and `right`.

### Titles and footers

Popovers often need a title. Nest `EuiPopoverTitle` somewhere inside the popover content. You can also add a similarly styled `EuiPopoverFooter` for smaller captions or call to action buttons.

<!-- eui-story id="layout-euipopover-euipopover--footer" label="EuiPopover nested" height="320" -->

### Padding sizes

`panelPaddingSize` adjusts the padding of the panel content. When you use a title or footer, the setting propagates to them. To set a different padding, pass `paddingSize` to `EuiPopoverTitle` or `EuiPopoverFooter`.

### Block level display

Popover anchors use `display: inline-block` by default, so they don't force a display on inline triggers. Set `display="block"` if you need to change this.

<!-- eui-story id="layout-euipopover-euipopover--block-display" label="EuiPopover block display" height="320" -->

### Fixed elements

A popover works on `position: fixed` elements. Set `repositionOnScroll` so the popover realigns to the fixed button on scroll.

### Constraining a popover inside a container

Pass an element to `container` to keep the popover from overflowing it. The example uses a panel as the container.

<!-- eui-story id="layout-euipopover-euipopover--container" label="EuiPopover nested" height="160" -->

### Initial focus

Use `initialFocus` to focus a child element when the popover opens. It takes a selector or a DOM node.

:::{accessibility} Accessibility recommendation
It can be jarring for keyboard and screen reader users to land on an element with no other context. Make sure the initial focus target makes sense on its own, or is the primary goal of the popover.
:::

<!-- eui-story id="layout-euipopover-euipopover--initial-focus" label="EuiPopover nested" height="320" -->

### Custom outside click behavior

To keep the popover from closing on outside clicks, use `focusTrapProps`. In the example, an outside click opens a confirm modal. The popover stays open if the user chooses to keep it.

<!-- eui-story id="layout-euipopover-euipopover--outside-click" label="EuiPopover nested" height="320" -->

### Removing the focus trap

`ownFocus={false}` removes the focus trap, so the popover does not trap focus within itself.

<!-- eui-story id="layout-euipopover-euipopover--without-focus-trap" label="EuiPopover without focus trap" height="320" -->

:::{warning} Accessibility warning
Removing `ownFocus` makes it difficult for keyboard-only and screen reader users to navigate to and from the popover.
:::

## Guidelines

### Accessibility requirements

:::{note} Popovers have three accessibility requirements
- Popover triggers must be anchored to elements that accept keyboard focus.
- Popovers can contain interactive elements. They must be controlled by a click handler.
- Popovers must not be activated by hover or focus events.
:::

### Avoid popover inception

Don't open a popover from another popover. Use [`EuiContextMenu`](/docs/components/context-menu/) to swap the panel content instead.

## API

<!-- eui-api definitions="EuiPopover:popover/popover,EuiPopoverTitle:popover/popover_title,EuiPopoverFooter:popover/popover_footer" -->

## Related guidance

- [Input popover](/docs/components/input-popover/)
- [Wrapping popover](/docs/components/wrapping-popover/)
- [Tooltip](/docs/components/tooltip/)
- [Context menu](/docs/components/context-menu/)
