---
title: Flyout
description: 'A panel that slides in from the side of the window to show detail or a complex form without losing the current page.'
docs_path: flyout
---

# Flyout

`EuiFlyout` is a fixed position panel that slides in from the side of the window. Use it for detailed context or complex forms when the user should keep their place on the page. It is a good alternative to a modal when the action is not transient.

<!-- eui-story id="layout-euiflyout-euiflyout--documentation" label="EuiFlyout" height="320" controls="side,size,type" -->

## Types

An overlay flyout is the default. It covers the page. A push flyout (`type="push"`) moves the page content aside instead. Push falls back to overlay below `pushMinBreakpoint`, compared with the `container` width if one is set.

Session flyouts (beta) group a main flyout with child flyouts. See session management below.

## Usage

### Visibility

You control visibility with your own state. `onClose` is required for the built-in dismiss buttons.

### Structure

Build the content with `EuiFlyoutHeader` and `EuiFlyoutFooter`, which pin to the top and bottom, and `EuiFlyoutBody`, which scrolls. Use `hasBorder` on the header when the body scrolls under it.

`paddingSize` is inherited by the header, body and footer. With `"none"`, add your own spacing.

`banner` on `EuiFlyoutBody` shows a callout at the top and adjusts the layout.

### Size and position

`size` is `'s'`, `'m'` or `'l'`, relative to the window with a minimum in pixels. A number or string sets a fixed width. `maxWidth` stops growth at a set width.

:::{warning}
Avoid a `maxWidth` smaller than `minWidth`. It has caveats.
:::

`side` sets the edge. `ownFocus` (default) dims the page and traps focus. Set `ownFocus={false}` to keep the page usable.

### Push flyouts

Push flyouts set `--euiPushFlyoutOffsetInlineStart` (left) and `--euiPushFlyoutOffsetInlineEnd` (right). Use them to position other fixed elements.

### Resizing

`resizable` lets users drag or use arrow keys to resize. Set numeric `minWidth` and `maxWidth`. `onResize` fires only on user resizes.

`EuiFlyoutResizable` is a thin wrapper that sets `resizable`. Prefer `EuiFlyout` with `resizable`.

<!-- eui-story id="layout-euiflyout-euiflyout--documentation-resizable" label="EuiFlyout resizable" height="320" -->

### Container

`container` scopes the flyout to an element. Sizing and breakpoints use the container width. Child flyouts inherit it. Pass `container={null}` to use the body.

### Menu (beta)

`flyoutMenuProps` configures the top menu bar: `title`, `leadingActions`, `trailingActions`, `pagination` and `showMaximizeButton` with `onMaximizeChange`. `flyoutMenuDisplayMode` is `'auto'` (default) or `'always'`.

Disabled menu actions need `toolTipContent` and `hasAriaDisabled`, so keyboard users can reach the explanation.

`trailingActions` replaces the deprecated `customActions`.

### Refs and scrolling

`ref` points to the flyout panel and `scrollContainerRef` to the outer `.euiFlyout__content`. `EuiFlyoutBody` has its own `scrollContainerRef` for the inner scroll area.

Popovers inside a flyout need `repositionOnScroll`, so they follow the body scroll.

### Session management (beta)

Set `session="start"` to create a managed session. The flyout becomes the main flyout, and main flyouts show in the history.

A flyout nested in a main flyout inherits the session and becomes a child. Use `session="inherit"` outside the JSX tree. Use `session="never"` to opt out.

Set the session title with `flyoutMenuProps.title`. It falls back to `aria-label`. Main flyouts hide it in the menu, so use `EuiFlyoutHeader` for the visible heading.

Child flyouts show beside the main flyout and stack above it on small screens. `hasChildBackground` shades the child.

A push flyout nested in another flyout needs an `EuiPortal` wrapper to position against the window.

Keep only local state, for example `setIsOpen(false)` in `onClose`. EUI closes the cascade for you. Don't close flyouts through the DOM or rebuild the cascade logic yourself.

## Guidelines

### Labels and focus

:::{accessibility}
Use `aria-labelledby={headingId}` to ensure the flyout is announced to screen readers.
:::

Overlay flyouts move focus in, trap it and return it on close. Use `focusTrapProps.returnFocus` to change where focus goes.

:::{warning} Manually return focus when the trigger element is removed
If the trigger element is removed from the DOM before the flyout closes, focus is lost to the document body. Manually return focus to an appropriate element using `focusTrapProps.returnFocus`.
:::

### Push flyouts

Push flyouts have no focus trap. They don't close on Escape, have no dialog role and give no screen reader guidance. Manage focus and announcements yourself.

### Sessions

In a session, the main and child flyouts act as one modal unit. The main flyout has `role="dialog"` and `aria-modal="true"`. On small screens the child becomes the modal.

### Footer actions

Add a close button in the footer. It is a larger target than the default close button.

## API

<!-- eui-api definitions="EuiFlyout:flyout/flyout,EuiFlyoutBody:flyout/flyout_body,EuiFlyoutHeader:flyout/flyout_header,EuiFlyoutFooter:flyout/flyout_footer,EuiFlyoutMenu:flyout/flyout_menu/flyout_menu,EuiFlyoutMenuAction:flyout/flyout_menu/types.docgen" -->

## Related guidance

- [Modal](/docs/components/modal/)
- [Focus trap](/docs/utilities/focus-trap/)
