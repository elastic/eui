---
title: Resizable container
description: 'A container of panels the user can resize by dragging or with the arrow keys, with optional collapsible panels.'
docs_path: resizable-container
---

# Resizable container

`EuiResizableContainer` lays out resizable panels. It uses a render prop that gives you `EuiResizablePanel` and `EuiResizableButton`. Put a button between two panels.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--documentation" label="EuiResizableContainer" height="228" controls="direction" -->

## Types

Use plain resizable panels for a fixed set of areas that users resize. Use collapsible panels when a panel can close to give space to the main content.

## Usage

### Panel sizes

Set `initialSize` (in percent) on each panel. EUI does the other size calculations. Set `minSize` on a panel to limit how small it can get.

Set `scrollable={false}` on a panel to remove overflow scrolling.

Use `direction="vertical"` for stacked panels. Change `direction` at runtime for responsive layouts.

### Events

Listen to `onResizeStart` and `onResizeEnd`. `onResizeStart` receives a `trigger` of `'pointer'` or `'key'`.

### Controlled sizes

To control sizes from outside, for example to store them in `localStorage`, pass `size` and `onPanelWidthChange`. Give each panel an `id`. Set either `initialSize` or `size`, not both.

:::{warning} Required properties
Either `initialSize` or `size` must be specified. Use `size` when a parent component controls sizing updates.
:::

### Panel styling

`EuiResizablePanel` is an `EuiPanel` in a wrapping `div`. It clears most panel styles. Add them back with `color`, `hasShadow` and `paddingSize`.

### Resize button

`EuiResizableButton` shows a grab handle. Set `indicator="border"` for a subdued border that only shows on hover or focus.

To build your own resize logic, import `EuiResizableButton` alone and attach your own pointer, touch and keyboard events.

### Collapsible panels

Set `mode="collapsible"` on a panel that may collapse, and `mode="main"` on the panel that takes the space. At least one panel must be `main`. The example below has one collapsible panel and one main panel.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--documentation-collapsible" label="EuiResizableContainer collapsible" height="228" -->

Pass `mode={['collapsible', options]}` to configure the toggle button, for example `position`, `className` or `data-test-subj`. Use `mode={['custom']}` to place your own toggle button. A collapsed panel still shows the default button to expand it.

Use the `actions` (third render prop argument) to collapse panels from outside. This can collapse every panel, so handle the empty state and keyboard navigation yourself.

## Guidelines

:::{accessibility} Make scrollable panels focusable
Add `tabIndex={0}` to panels with a fixed height or a lot of content. This lets keyboard users focus them and scroll with the arrow keys.
:::

Users can resize with the arrow keys when the `EuiResizableButton` has focus.

## API

<!-- eui-api definitions="EuiResizableContainer:resizable_container/resizable_container,EuiResizablePanel:resizable_container/resizable_panel,EuiResizableButton:resizable_container/resizable_button" -->

## Related guidance

- [Panel](/docs/components/panel/)
- [Split panel](/docs/components/split-panel/)
