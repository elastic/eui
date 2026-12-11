---
title: Tooltip
description: 'Short, non-essential text shown on hover or focus of an element.'
docs_path: tooltip
---

# Tooltip

`EuiToolTip` shows short, non-essential text that names or describes an element in more detail.

<!-- eui-story id="display-euitooltip--documentation" label="EuiToolTip" height="120" -->

## Usage

- Wrap any element and set `content`. Add `title` if needed.
- `position` is a suggestion. The tooltip moves if it gets too close to the screen edge.
- `offset` sets the distance to the anchor. The default is `16`.
- `EuiToolTip` wraps children in an inline-block `span`. For block-level children set `display="block"`. The DOM may then break the HTML5 spec.
- `EuiToolTip` adds `onFocus` and `onBlur` to the cloned child. A custom child component must pass them to its root element.
- On `position: fixed` anchors, set `repositionOnScroll` so the tooltip follows the anchor.
- By default `aria-describedby` links the tooltip to the anchor. If the content repeats the anchor's accessible label (for example an icon button), set `disableScreenReaderOutput`.

## Guidelines

- Always prefer `EuiToolTip` over the HTML `title` attribute. Native tooltips are unstyled, inaccessible on touch devices and inconsistently read by screen readers.
- Anchor to a focusable element. For a non-interactive tag, add `tabIndex={0}`.
- Use plain text only. Tooltip content is not reachable by keyboard, so links, buttons and inputs inside it are inaccessible (WCAG 2.1.1 and 1.4.13). Use a popover for interactive content.
- Natively `disabled` elements can't be focused, so keyboard users can't see the tooltip. On EUI buttons use `hasAriaDisabled`. On other elements use `aria-disabled="true"` and `pointer-events: none`.

## API

<!-- eui-api definitions="EuiToolTip:tool_tip/tool_tip" -->

## Related guidance

- [Icon tip](/docs/components/icon-tip/)
- [Popover](/docs/components/popover/)
