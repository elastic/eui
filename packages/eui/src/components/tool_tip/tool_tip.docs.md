---
title: Tooltip
description: 'Short, non-essential text shown on hover or focus of an element.'
docs_path: tooltip
---

# Tooltip

`EuiToolTip` shows short, non-essential text that names or describes an element in more detail.

<!-- eui-story id="display-euitooltip--documentation" label="EuiToolTip" height="120" controls="content,position" -->

## Types

To explain an icon, use [icon tip](/docs/components/icon-tip/). It is an `EuiIcon` with a tooltip built in.

## Usage

### Content and position

Wrap any element and set `content`. Add `title` if needed. `position` is a suggestion. The tooltip moves if it gets too close to the screen edge. `offset` sets the distance to the anchor. The default is `16`.

### Anchors and layout

`EuiToolTip` wraps its children in an inline-block `span`. For block-level children, set `display="block"`. The DOM may then break the HTML5 spec.

`EuiToolTip` adds `onFocus` and `onBlur` to the child it clones. A custom child component must pass them to its root element. On a `position: fixed` anchor, set `repositionOnScroll` so the tooltip follows the anchor.

### Screen reader output

By default, `aria-describedby` links the tooltip to the anchor. If the content repeats the anchor's accessible label, for example on an icon button, set `disableScreenReaderOutput`.

## Guidelines

### Use EuiToolTip

:::{tip} `EuiToolTip` vs browser tooltip
Always prefer `EuiToolTip` over the HTML `title` attribute. Native browser tooltips are unstyled, inaccessible on touch devices and have inconsistent screen reader support.
:::

### Focus

Anchor to a focusable element. For a non-interactive tag, add `tabIndex={0}`.

Natively `disabled` elements can't be focused, so keyboard users can't see the tooltip. On EUI buttons, use `hasAriaDisabled`. On other elements, use `aria-disabled="true"` and `pointer-events: none`.

The example below shows a tooltip on an `EuiButton` with `hasAriaDisabled`.

<!-- eui-story id="display-euitooltip--documentation-disabled" label="EuiToolTip on disabled button" height="120" -->

### Content

Use plain text only. Tooltip content is not reachable by keyboard, so links, buttons and inputs inside it are inaccessible (WCAG 2.1.1 and 1.4.13). Use a [popover](/docs/components/popover/) for interactive content.

## API

<!-- eui-api definitions="EuiToolTip:tool_tip/tool_tip" -->

## Related guidance

- [Icon tip](/docs/components/icon-tip/)
- [Popover](/docs/components/popover/)
