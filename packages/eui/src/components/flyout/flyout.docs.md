---
title: Flyout
description: 'A panel that slides in from the side of the window to show detail or a complex form without losing the current page.'
docs_path: flyout
---

# Flyout

`EuiFlyout` is a fixed position panel that slides in from the side of the window. Use it for detailed context or complex forms when the user should keep their place on the page. It is a good alternative to a modal when the action is not transient.

<!-- eui-story id="layout-euiflyout-euiflyout--basic" label="EuiFlyout" height="320" controls="side,size,type" -->

## Types

An overlay flyout is the default. It covers the page. A push flyout (`type="push"`) moves the page content aside instead, so users can keep interacting with it. Push falls back to overlay below `pushMinBreakpoint`, compared with the `container` width if one is set.

Session flyouts (beta) group a main flyout with child flyouts. See Session management below.

## Usage

Like modals, you control the visibility of the flyout with your own state. `EuiFlyout` requires an `onClose` handler for its internal dismiss buttons.

### Accessing flyout elements

Pass a React `ref` to `EuiFlyoutHeader` or `EuiFlyoutFooter` to access its root `div`. On `EuiFlyout`, `ref` points to the flyout panel and `scrollContainerRef` points to the outer `.euiFlyout__content` container that wraps the header, body and footer. `EuiFlyoutBody` has a separate `scrollContainerRef` that points to its inner overflow container.

Normally, the body container is what scrolls. The outer container scrolls only when you use `EuiFlyoutBody` and the header, body and footer together exceed the viewport height, usually on short screens. To respond to every scroll, attach to both containers.

Popovers inside a flyout need `repositionOnScroll`, so they follow the body scroll.

### More complicated flyout

`EuiFlyoutHeader` and `EuiFlyoutFooter` are pinned to the top and bottom of the flyout, so navigation and actions stay visible. `EuiFlyoutBody` fills the space between them and overflows automatically. Use `hasBorder` on the header when the body scrolls under it.

### Sizing

`size` is `'s'`, `'m'` or `'l'`. These set the width relative to the window size, with a minimum width in pixels. You can also pass your own fixed width as a number or string.

### Padding

The header, body and footer inherit their padding from the wrapping `EuiFlyout`, so all horizontal edges line up whatever the `paddingSize`. With `paddingSize="none"`, add your own spacing between the content and the edges of the flyout.

<!-- eui-story id="layout-euiflyout-euiflyout--padding-size" label="EuiFlyout padding" height="320" controls="paddingSize" -->

### Banners

To highlight information at the top of a flyout, pass an `EuiCallOut` to the `banner` prop of `EuiFlyoutBody`. The layout adjusts to fit it.

<!-- eui-story id="layout-euiflyout-euiflyout--with-call-out-banner" label="EuiFlyout banner" height="320" -->

### Without ownFocus

Like modals, flyouts usually obscure the page beneath them. `ownFocus` (default `true`) wraps the flyout in an overlay mask and traps focus. When a flyout shows more information or controls but the page must stay interactive, set `ownFocus={false}`. The page content stays visible and clickable.

<!-- eui-story id="layout-euiflyout-euiflyout--without-own-focus" label="EuiFlyout without own focus" height="320" -->

### Understanding max-width

By default, a flyout keeps growing with the width of the window. To stop the growth at an ideal width, set `maxWidth` to `true`, or pass your own width.

:::{warning}
Avoid a `maxWidth` smaller than `minWidth`. It has caveats.
:::

<!-- eui-story id="layout-euiflyout-euiflyout--max-width" label="EuiFlyout max width" height="320" -->

### Push flyout

Another way to keep the page usable while a flyout is open is to change the `type` from `overlay` to `push`.

:::{warning} Push flyouts need an accessible name
Push flyouts do not use a focus trap, do not close on Escape, do not have a [dialog role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/dialog_role) and do not include the screen reader guidance that overlay flyouts have by default. The page next to them stays usable.

A push flyout with an accessible name has `role="complementary"` and takes focus when it opens. The name comes from `aria-label`, `aria-labelledby`, or a `flyoutMenuProps.title` when the menu renders (set `flyoutMenuDisplayMode="always"` for a title-only menu). Without a name it gets no role and does not take focus. Flyouts rendered as `nav` keep their role.

A push flyout updated in place does not move focus again, and it keeps the trigger it had when it mounted. Remount it with a `key`, or manage focus yourself, to follow a new item.

When a push flyout closes, it returns focus to the trigger element if focus was still inside the flyout or was lost to the document body. `focusTrapProps.returnFocus` customizes this the same way as for overlay flyouts.

Be cautious with push flyouts and manage your own screen reader experience.
:::

A push flyout still positions itself as `fixed`, but adds padding to the body element of the document to make room for its width. Because this squishes the page content, the flyout changes back to `overlay` at smaller window widths. Adjust this minimum breakpoint with `pushMinBreakpoint`.

<!-- eui-story id="layout-euiflyout-euiflyout--push" label="EuiFlyout push" height="320" -->

#### Relative positioning

Push flyouts set global CSS variables that you can use to position other elements in your application relative to the flyout width:

- `--euiPushFlyoutOffsetInlineStart` is set when `side="left"`.
- `--euiPushFlyoutOffsetInlineEnd` is set when `side="right"`.

The variables update when the flyout resizes and are removed when it closes.

```css
.custom-fixed-sidebar {
  /* Adjust sidebar position when left push flyout is open */
  inset-inline-start: var(--euiPushFlyoutOffsetInlineStart, 0);
}
```

### Resizable flyout

Set `resizable` to let users drag the flyout edge with the mouse, or focus it and use the arrow keys, to resize it. This helps when the available space is unpredictable because of dynamic content, and lets users fit the content to their own screens and workflows.

`EuiFlyoutResizable` is a thin wrapper around `EuiFlyout` that sets `resizable` for you. For new code, use `EuiFlyout` with `resizable`.

Set reasonable numeric `minWidth` and `maxWidth` values based on the flyout content and page content that you can predict. Without `minWidth`, users cannot resize the flyout narrower than 200px.

`onResize` is called only when the user resizes the flyout, so a width you save from it is never replaced by a shrunk one.

<!-- eui-story id="layout-euiflyout-euiflyout--resizable" label="EuiFlyout resizable" height="320" -->

#### Resizing in a session

In a flyout session, a resizable main flyout and its child stay side by side whenever they can. If the user dragged the main flyout so wide that the child does not fit beside it, the main flyout shrinks to the largest width that fits. This happens when the child opens, or when the available space narrows. When the child closes or the space widens again, the main flyout returns to the width the user dragged it to. With a named `size`, that width scales with the available space.

<!-- eui-story id="layout-euiflyout-euiflyout--resizable-session" label="EuiFlyout resizable session" height="320" -->

A resizable child flyout keeps its shrunk width, so the main flyout gets the space back first. The flyouts still stack when the available space is too narrow, or when the `minWidth` of the main flyout leaves no room for the child.

### Container-relative positioning

By default, flyouts use `position: fixed` and are positioned relative to the viewport. The `container` prop scopes a flyout to a specific region of the page instead. EUI uses the bounding rect of the container to compute inline positioning styles that visually constrain the flyout within it. The flyout stays in `document.body` with `position: fixed`, and the container is not changed, except for the padding of a push flyout (`paddingInlineEnd` or `paddingInlineStart`).

This is useful when flyouts should not overlap application chrome such as side navigation or toolbars. In Kibana, for example, the default container is the application content area, so flyouts stay within the app region.

```tsx
const [containerEl, setContainerEl] = useState<HTMLElement | null>(null);

<main ref={setContainerEl}>
  {isFlyoutVisible && (
    <EuiFlyout container={containerEl} onClose={closeFlyout}>
      {/* ... */}
    </EuiFlyout>
  )}
</main>
```

Resize clamping and responsive breakpoints use the container width as the reference instead of the viewport width.

<!-- eui-story id="layout-euiflyout-euiflyout--container-positioning" label="EuiFlyout container" height="320" -->

#### Child flyout inheritance

Child flyouts inherit the `container` from the parent flyout, so you do not need to pass it to them. To use the document body as the reference for a child instead, pass `container={null}`.

### Flyout menu (beta)

:::{note}
This component is still in beta and may change.
:::

`EuiFlyoutMenu` is the top menu bar of a flyout. It is a private component. You control it with the `flyoutMenuProps` and `flyoutMenuDisplayMode` props of `EuiFlyout`. `flyoutMenuProps` takes `title`, `leadingActions`, `trailingActions`, `pagination`, `showMaximizeButton` and `onMaximizeChange`.

<!-- eui-story id="layout-euiflyout-euiflyout--menu-with-pagination-and-maximize" label="EuiFlyout menu" height="320" -->

#### Actions

`trailingActions` render before the close button and show a tooltip when `toolTipContent` is set. `leadingActions` render at the start of the menu bar, after any built-in leading controls (pagination, or back and history). A divider shows between the built-in controls and `leadingActions` when both exist.

Each action accepts any `EuiButtonIcon` prop and arbitrary `data-*` attributes. The menu bar sets `color`, `size`, `display`, `iconSize` and `isSelected` itself, so every action looks the same.

When an action is disabled, set `toolTipContent` to explain why. Also set `hasAriaDisabled` so the button stays focusable and keyboard users can reach the tooltip.

<!-- eui-story id="layout-euiflyout-euiflyout--menu-actions" label="EuiFlyout menu actions" height="320" -->

:::{important} Deprecation
The `customActions` prop is deprecated in favor of `trailingActions`. It still works as a compatibility alias. If you pass both, `trailingActions` takes precedence.
:::

In managed session flyouts (see Session management below), the flyout manager adds a back button and a history popover to the menu to navigate between flyout sessions. The history popover appears only when there is more than one session to go back to. With a single previous session, only the back button shows, because the popover would duplicate it.

#### Pagination

Pass a `pagination` object to `flyoutMenuProps` to render Prev and Next controls and a position counter in the menu bar. Use it when the flyout shows one item from an ordered list, such as a data table or search results, and users should step through the items without closing the flyout.

Use `leadingActions` to group actions next to the pagination controls. A divider shows between them automatically.

The Prev and Next buttons use up and down chevrons by default. When you provide the `onFirst` and `onLast` jump controls, they switch to left and right chevrons to match the horizontal navigation axis.

#### Maximize

Set `showMaximizeButton` in `flyoutMenuProps` to add a maximize and restore button after the `trailingActions`. A maximized flyout fills the full width of its `container`, or the viewport if there is no container, so it never covers navigation or sidebars outside the container. The resize handle is hidden while maximized. Restoring returns the flyout to its previous width, including a width set by dragging.

Use `onMaximizeChange` to respond to changes. It is called with the new state each time the flyout is maximized or restored. A flyout always opens restored, so reset any state you keep when it closes. In a managed session, `getFlyoutManagerStore().setFlyoutMaximized()` also maximizes or restores the main flyout, as long as it sets `showMaximizeButton`.

A maximized `type="push"` flyout stops pushing the page content, but still does not close on Escape.

In a managed session, only the main flyout has the button. A maximized main flyout stays maximized when a child opens: the child keeps its own width, and the main flyout fills the rest of the container.

- A `resizable` child moves its resize handle to the edge it shares with the main flyout. It can be widened to 80% of the container, which keeps 10% of the container for the main flyout to restore to. A main flyout with a larger `minWidth` lowers the limit for the child to match.
- After the main flyout restores, the child keeps the width it was dragged to.
- A `resizable` main flyout takes the widest width that fits beside the child. A main flyout that is not resizable returns to its `size`, and the pair stacks if it no longer fits side by side.
- A `size="fill"` child goes back to filling the space beside the main flyout.

#### Menu display mode

`flyoutMenuDisplayMode` controls when the menu renders:

- `'auto'` (default): render the menu only when it has navigation content (back button, history, custom actions or `showMaximizeButton`) or a visible title. Otherwise use a standalone close button.
- `'always'`: always render the menu, even if it contains only a close button.

<!-- eui-story id="layout-euiflyout-euiflyout--menu-display-mode" label="EuiFlyout menu display mode" height="320" controls="flyoutMenuDisplayMode" -->

### Session management (beta)

`EuiFlyout` has opt-in session management built in. It lets you create complex flyout compositions and journeys. It handles side-by-side rendering of parent and child flyouts, flyout transitions and shared state.

#### Sessions

The `session` prop creates managed flyouts. When set to `start`, it activates the session logic that handles multi-flyout flows, including side-by-side flyouts and flyout stacks with history support. Managed flyouts work with other managed and unmanaged flyouts across the application, so you can adopt them without compatibility concerns.

Each flyout with `session="start"` creates a new session and becomes the main flyout of that session. To create a child flyout, which belongs to the same session as the main flyout, either:

- render it inside the children of the main flyout (nested in the JSX tree), or
- set `session="inherit"` explicitly. This is required when the child renders outside the JSX tree of its parent, such as in another React root.

A flyout nested in a parent flyout without an explicit `session` prop inherits the session automatically.

<!-- eui-story id="layout-euiflyout-euiflyout--session-with-child-flyout" label="EuiFlyout session" height="320" -->

To keep a flyout out of the session system, set `session="never"`, or do not nest it in a parent flyout. A nested flyout with `session="never"` renders as a regular, unmanaged flyout.

#### Session title

Managed flyout sessions need a title for the history navigation. Set it with `flyoutMenuProps.title`. If it is missing, the manager uses the `aria-label` of `EuiFlyout`. If neither exists, it uses a default title.

:::{note}
`flyoutMenuProps.title` is hidden from the menu on main flyouts, which should use `EuiFlyoutHeader` for the visible heading. It shows in the menu of child flyouts. For main flyouts, the title is mostly used for history navigation.
:::

```tsx
{/* Render a new main flyout and create a flyout session */}
<EuiFlyout
  session="start"
  flyoutMenuProps={{ title: 'My main flyout' }}
  aria-labelledby="myFlyoutHeading"
>
  <EuiFlyoutHeader>
    <EuiTitle>
      <h2 id="myFlyoutHeading">I'm the main flyout heading</h2>
    </EuiTitle>
  </EuiFlyoutHeader>
  <EuiFlyoutBody>I'm the main flyout body</EuiFlyoutBody>
  <EuiFlyout session="inherit" flyoutMenuProps={{ title: 'My child flyout' }}>
    {/* No EuiFlyoutHeader: the child menu shows the title from flyoutMenuProps */}
    <EuiFlyoutBody>I'm the child flyout of the same session</EuiFlyoutBody>
  </EuiFlyout>
</EuiFlyout>
```

#### Session icon

Set `iconType` in `flyoutMenuProps` to show an icon next to the session title in the history popover. It helps users tell sessions apart when they navigate the history. The icon shows only in the history popover, not in the menu bar of the flyout.

The example opens a second session, so the history popover shows both icons.

<!-- eui-story id="layout-euiflyout-euiflyout--session-icon" label="EuiFlyout session icon" height="320" -->

#### Scoping history (`historyKey`)

By default, every `session="start"` flyout gets its own history group. The Back button and history popover show only entries from flyouts in the same group.

Several areas of a product can open `session="start"` flyouts independently, for example an Alerts panel and a Logs panel that are active at the same time. Each area has its own history unless you configure it.

To make two or more independently rendered flyouts share one history, so that Back moves between them, pass the same `Symbol` as `historyKey` to each. The comparison uses `Symbol` identity, so you must pass the same reference.

```tsx
// Create the key once, outside the component or in a shared module.
const alertsHistoryKey = Symbol('alerts');

<EuiFlyout session="start" historyKey={alertsHistoryKey} flyoutMenuProps={{ title: 'Alert overview' }}>
  {/* ... */}
</EuiFlyout>

<EuiFlyout session="start" historyKey={alertsHistoryKey} flyoutMenuProps={{ title: 'Alert detail' }}>
  {/* ... */}
</EuiFlyout>
```

Flyouts that use a different key, or none, keep a separate, isolated history.

:::{note}
`historyKey` only matters on `session="start"` (main) flyouts. Child flyouts attach to the most recent session, which already has the key from its main flyout. Do not pass `historyKey` on child flyouts.
:::

Closing a managed flyout, with the close button or `ACTION_CLOSE_ALL`, closes all flyouts in the same history group and leaves flyouts in other groups untouched.

#### Reacting to a flyout becoming active

Pass `onActive` to a managed flyout to run code when it becomes the active flyout of its session. Use it to resynchronize your own state when the user navigates through the history menu or the back button, which can show a flyout without any action from your code.

`onActive` fires when:

- A main flyout mounts as the current session.
- A child flyout mounts as the current child of the session.
- A main flyout becomes the current session again, for example when the user navigates back to it, or when a newer session closes.
- A main flyout's own child flyout opens, changes or closes. The main flyout fires again each time, even though it was already visible.

`onActive` does not fire when:

- The title or icon of the flyout changes.
- Another session opens on top of the flyout, because the flyout is no longer active.
- The flyout has `session="never"`, or is not managed.

```tsx
<EuiFlyout
  session="start"
  flyoutMenuProps={{ title: 'Alert overview' }}
  onActive={() => refreshAlert(alertId)}
>
  {/* ... */}
</EuiFlyout>
```

Because a main flyout also fires when its child opens or closes, keep `onActive` callbacks idempotent.

#### Types of managed flyouts

You do not need to think about the internals of managed flyouts, but it helps to know the two types, main and child.

- Main flyouts are the backbone of session management. Each flyout with `session="start"` creates a new session and becomes its main flyout. Main flyouts appear in the history and users can jump back to them with the history popover. Use them for primary information, such as an overview of an alert.
- Child flyouts belong to a main flyout of their session. Use them for secondary information, such as the visualization of an alert. `hasChildBackground` shades the background of the child flyout (`colors.backgroundBaseSubdued`). On smaller screens, child flyouts stack above the parent.

<!-- eui-story id="layout-euiflyout-euiflyout--child-background" label="EuiFlyout child background" height="320" -->

#### Closing behavior

EUI handles session management, cascade closing and cleanup. You only manage your local React state, for example `setIsOpen(false)` in `onClose`. EUI updates its manager state before your `onClose` runs.

Do keep state simple, and let EUI close children when a parent closes:

```tsx
const [isOpen, setIsOpen] = useState(false);

<EuiFlyout session="start" onClose={() => setIsOpen(false)}>
  {/* Parent content */}
  <EuiFlyout session="inherit" onClose={() => setChildOpen(false)}>
    {/* Child content */}
  </EuiFlyout>
</EuiFlyout>
```

Do not implement cascade close logic yourself, for example calling `setChildOpen(false)` in the parent `onClose`. The internal reducer already closes children, and manual logic can conflict with the manager state.

Do not bypass React state with direct DOM manipulation, such as `document.querySelector('.euiFlyout').remove()`. It skips the React lifecycle and the manager state updates.

## Guidelines

### Accessibility requirement

:::{accessibility}
Use `aria-labelledby={headingId}` to ensure the flyout is announced to screen readers.
:::

For consistency across flyouts, build the header with `EuiFlyoutHeader` and `hasBorder`, containing an `EuiTitle` with `size="m"` and an `h2` that has the `headingId`.

### Focus management

`EuiFlyout` with `type="overlay"` manages focus for keyboard and screen reader users. It automatically:

1. Moves focus into the flyout when it opens.
2. Traps focus inside the flyout while it is open.
3. Returns focus to the trigger element when it closes.

Use `focusTrapProps` to customize this. For example, `returnFocus` lets you send focus to another element:

```tsx
<EuiFlyout
  focusTrapProps={{
    returnFocus: (triggerElement) => {
      // Return true to use the default behavior (focus triggerElement)
      // Return false to prevent the default behavior
      if (customElement.current) {
        customElement.current.focus();
        return false;
      }
      return true;
    },
  }}
/>
```

:::{warning} Manually return focus when the trigger element is removed
If the trigger element is removed from the DOM before the flyout closes, focus is lost to the document body. Manually return focus to an appropriate element using `focusTrapProps.returnFocus`.
:::

### Push flyouts

Push flyouts have no focus trap, do not close on Escape, have no dialog role and give no screen reader guidance. Manage focus and announcements yourself.

### Sessions

In a session, the main and child flyouts act as one modal unit. The main flyout has `role="dialog"` and `aria-modal="true"`, and the child defers to it in side-by-side mode. On smaller screens, where the flyouts stack, the child becomes the active modal. Keyboard navigation flows between parent and child, and focus is managed when flyouts close.

### Footer actions

Add a close button in the footer. It is a larger target than the default close button.

## API

<!-- eui-api definitions="EuiFlyout:flyout/flyout,EuiFlyoutBody:flyout/flyout_body,EuiFlyoutHeader:flyout/flyout_header,EuiFlyoutFooter:flyout/flyout_footer,EuiFlyoutMenu:flyout/flyout_menu/flyout_menu,EuiFlyoutMenuAction:flyout/flyout_menu/types.docgen" -->

## Related guidance

- [Modal](/docs/components/modal/)
- [Focus trap](/docs/utilities/focus-trap/)
