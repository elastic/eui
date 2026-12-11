---
title: Flyout
description: 'A panel that slides in from the side of the window to show detail or a complex form without losing the current page.'
docs_path: flyout
---

# Flyout

`EuiFlyout` is a fixed position panel that slides in from the side of the window. Use it for detailed context or complex forms when the user should keep their place on the page. It is a good alternative to a modal when the action is not transient.

<!-- eui-story id="layout-euiflyout-euiflyout--documentation" label="EuiFlyout" height="320" -->

## Usage

- You control visibility with your own state. `onClose` is required for the built-in dismiss buttons.
- Build the content with `EuiFlyoutHeader` and `EuiFlyoutFooter` (pinned to the top and bottom) and `EuiFlyoutBody` (scrolls). Use `hasBorder` on the header when the body scrolls under it.
- `size` is `'s'`, `'m'` or `'l'`, relative to the window with a minimum in pixels. A number or string sets a fixed width. `maxWidth` stops growth at a set width.
- `paddingSize` is inherited by the header, body and footer. With `"none"`, add your own spacing.
- `banner` on `EuiFlyoutBody` shows a callout at the top and adjusts the layout.
- `side` sets the edge. `ownFocus` (default) dims the page and traps focus. `ownFocus={false}` keeps the page usable.
- `type="push"` moves the page content aside instead of overlaying it. It falls back to `overlay` below `pushMinBreakpoint`, compared with the `container` width if one is set.
- Push flyouts set `--euiPushFlyoutOffsetInlineStart` (left) and `--euiPushFlyoutOffsetInlineEnd` (right) so you can position other fixed elements.
- `resizable` lets users drag or use arrow keys to resize. Set numeric `minWidth` and `maxWidth`. `onResize` fires only on user resizes. `EuiFlyoutResizable` is a thin wrapper that sets `resizable`. Prefer `EuiFlyout` with `resizable`.
- `container` scopes the flyout to an element. Sizing and breakpoints use the container width. Child flyouts inherit it. Pass `container={null}` to use the body.
- `flyoutMenuProps` configures the top menu bar (beta): `title`, `leadingActions`, `trailingActions`, `pagination` and `showMaximizeButton` with `onMaximizeChange`. `flyoutMenuDisplayMode` is `'auto'` (default) or `'always'`.
- Disabled menu actions need `toolTipContent` and `hasAriaDisabled` so keyboard users can reach the explanation.
- `trailingActions` replaces the deprecated `customActions`.
- `ref` points to the flyout panel and `scrollContainerRef` to the outer `.euiFlyout__content`. `EuiFlyoutBody` has its own `scrollContainerRef` for the inner scroll area.
- Popovers inside a flyout need `repositionOnScroll` so they follow the body scroll.

### Session management (beta)

- `session="start"` creates a managed session and makes the flyout the main flyout. Main flyouts show in the history.
- A flyout nested in a main flyout inherits the session and becomes a child. Use `session="inherit"` outside the JSX tree. `session="never"` opts out.
- Set the session title with `flyoutMenuProps.title`. It falls back to `aria-label`. Main flyouts hide it in the menu, so use `EuiFlyoutHeader` for the visible heading.
- Child flyouts show beside the main flyout, and stack above it on small screens. `hasChildBackground` shades the child.
- A push flyout nested in another flyout needs an `EuiPortal` wrapper to position against the window.
- Only keep local state, for example `setIsOpen(false)` in `onClose`. EUI handles cascade closing. Do not close flyouts through the DOM or reimplement cascade logic.

## Guidelines

- Set `aria-labelledby` to the heading id so screen readers announce the flyout.
- Overlay flyouts move focus in, trap it and return it on close. Use `focusTrapProps.returnFocus` to change where focus goes, especially if the trigger is removed before close.
- Push flyouts have no focus trap, do not close on Escape, have no dialog role and no screen reader guidance. Manage focus and announcements yourself.
- In a session, the main and child flyouts act as one modal unit: the main flyout has `role="dialog"` and `aria-modal="true"`. On small screens the child becomes the modal.
- Add a close button in the footer as a larger target than the default one.

## API

<!-- eui-api definitions="EuiFlyout:flyout/flyout,EuiFlyoutBody:flyout/flyout_body,EuiFlyoutHeader:flyout/flyout_header,EuiFlyoutFooter:flyout/flyout_footer,EuiFlyoutMenu:flyout/flyout_menu/flyout_menu,EuiFlyoutMenuAction:flyout/flyout_menu/types.docgen" -->

## Related guidance

- [Modal](/docs/components/modal/)
- [Focus trap](/docs/utilities/focus-trap/)
