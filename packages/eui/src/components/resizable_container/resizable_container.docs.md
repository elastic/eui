---
title: Resizable container
description: 'A container of panels the user can resize by dragging or with the arrow keys, with optional collapsible panels.'
docs_path: resizable-container
---

# Resizable container

`EuiResizableContainer` lays out resizable panels. It uses a render prop that gives you `EuiResizablePanel` and `EuiResizableButton`. Put a button between two panels.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--basic" label="EuiResizableContainer" height="228" controls="direction" -->

## Types

Use plain resizable panels for a fixed set of areas that users resize. Use collapsible panels when a panel can close to give space to the main content.

`EuiResizableContainer` uses the [render props](https://reactjs.org/docs/render-props.html#using-props-other-than-render) technique. Its child function receives `EuiResizablePanel` and `EuiResizableButton` for the layout, and `actions` for custom collapse and resize handling. Wrap parts of your content in `EuiResizablePanel` and put an `EuiResizableButton` between them.

## Usage

### Horizontal resizing

The most common case is two panels with a resizer between them. Users drag the resizer to change the panel sizes. They can also focus the resizer and use the left and right arrow keys.

- Add `initialSize` (in percent) to each panel to set its starting size. EUI does the other size calculations.
- Add `minSize` to a panel to limit how small it can get. It is a string such as `"30%"` or `"200px"`.
- Add `scrollable={false}` to a panel to remove overflow scrolling.

Use `accountForScrollbars` on `EuiResizableButton` when the handle overlaps a scrollbar of the panel before or after it. It removes the overlap for the given side (`before`, `after` or `both`).

### Resizable panel options

`EuiResizablePanel` is an `EuiPanel` wrapped in a `div` that controls the width. It stretches to fill its container and accepts the same props as [EuiPanel](/docs/components/panel/).

The default props clear most of the panel styles. Add them back with `color`, `hasShadow`, `borderRadius` and `paddingSize`. Use `wrapperPadding` to add padding to the wrapping `div`, so the scroll stays inside the panel. You can also put an `EuiPanel` inside a panel. It does not stretch and scrolls within the resizable panel.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--styled-panels" label="Styled panels" height="228" -->

### Horizontal resizing with controlled widths

Sometimes you need to control panel sizes from outside, for example to store them in `localStorage` or to switch between predefined layouts. Pass `size` to each panel and update it from `onPanelWidthChange` on the container. The callback receives an object of panel ids and sizes in percent, so give each panel an `id`.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--controlled-widths" label="Controlled widths" height="276" -->

:::{warning} Required properties
Either `initialSize` or `size` must be specified. Use `size` when a parent component controls sizing updates.
:::

### Vertical resizing

Set `direction="vertical"` on `EuiResizableContainer` to stack the panels and resize them vertically.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--vertical" label="Vertical resizing" height="328" -->

### Resizable container callbacks

Use `onResizeStart` and `onResizeEnd` to listen for when resizing starts and ends. `onResizeStart` receives a `trigger` of `'pointer'` or `'key'`, which tells you which user action started the resize.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--resize-callbacks" label="Resize callbacks" height="466" -->

### Collapsible resizable panels

Panels can be collapsible. A collapsible panel hides its content and shrinks to a minimal width. This is meant for large, layout-level areas that give space to a main content area, for example collapsing an action panel to focus on the primary panel.

Set `mode="collapsible"` on a panel that may collapse, and `mode="main"` on the panel that takes the space. From the `mode` values, the container decides where to place the toggle button and how collapsing works. To prevent empty states, not every panel can be `collapsible`. At least one panel must be `main`.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--with-collapsible-panel" label="EuiResizableContainer collapsible" height="228" -->

### Responsive layout

Change `direction` at runtime to adapt the layout to the screen size. For example, use `useIsWithinBreakpoints(['xs', 's'])` to switch to `vertical` on small screens.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--responsive-direction" label="Responsive direction" height="328" -->

### Collapsible panel options

A panel with `mode="collapsible"` also accepts options for its toggle button as a second value:

```ts
mode={['collapsible', {
  'data-test-subj': 'panel-1-toggle',
  className: 'panel-toggle',
  position: 'top',
}]}
```

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--collapse-button-options" label="Collapse button options" height="278" -->

### Collapsible panels with external control

The child function of `EuiResizableContainer` receives `actions` as its third argument. Use them to access internal methods from a parent component, for example to collapse a panel from your own button.

When you bypass the container logic, you can create states it would otherwise prevent. For example, you can collapse every panel. Your app then has to handle the empty state and keyboard navigation.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--external-collapse-control" label="External collapse control" height="228" -->

### Custom collapse button

Use `mode={['custom']}` to place your own toggle button inside a panel. A collapsed panel still shows the default button, so users can expand it again. For consistency, use the `transition*` icon types.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--custom-collapse-button" label="Custom collapse button" height="228" -->

### Resizable button indicator

`EuiResizableButton` shows a grab handle by default as a hint that users can resize. When resizing is nice to have rather than the focus, or the page has many other busy elements, set `indicator="border"`. It shows a subdued border that only gives a resize hint on hover or focus.

<!-- eui-story id="layout-euiresizablecontainer-euiresizablecontainer--border-indicator" label="Border indicator" height="228" -->

### Custom resize logic

To skip `EuiResizableContainer` completely, import the standalone `EuiResizableButton`. You then attach your own mouse, touch and keyboard events and logic to the button.

<!-- eui-story id="layout-euiresizablecontainer-subcomponents-euiresizablebutton--custom-resize-logic" label="Custom resize logic" height="178" -->

## Guidelines

:::{accessibility} Make scrollable panels focusable
Add `tabIndex={0}` to panels with a fixed height or a lot of content. This lets keyboard users focus them and scroll to the bottom with the arrow keys.
:::

Users can resize with the arrow keys when the `EuiResizableButton` has focus. If you build custom resize logic, add keyboard support yourself.

## API

<!-- eui-api definitions="EuiResizableContainer:resizable_container/resizable_container,EuiResizablePanel:resizable_container/resizable_panel,EuiResizableButton:resizable_container/resizable_button" -->

## Related guidance

- [Panel](/docs/components/panel/)
- [Split panel](/docs/components/split-panel/)
