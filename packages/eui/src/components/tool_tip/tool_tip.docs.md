---
title: Tooltip
description: 'Short, non-essential text shown on hover or focus of an element.'
docs_path: tooltip
---

# Tooltip

`EuiToolTip` provides short, non-essential, contextual information, usually naming or describing an element in more detail. If you need interactive content or anything other than text, use a [popover](/docs/components/popover/) instead.

:::{tip} `EuiToolTip` vs browser tooltip
Always prefer `EuiToolTip` over the HTML `title` attribute. Native browser tooltips are unstyled, inaccessible on touch devices and have inconsistent screen reader support across browsers and platforms.
:::

<!-- eui-story id="display-euitooltip--basic" label="EuiToolTip" height="120" controls="content,position" -->

## Types

To explain options, other controls or parts of the interface with an icon, use [icon tip](/docs/components/icon-tip/). It is an `EuiIcon` with a tooltip built in.

## Usage

### Content and position

Wrap `EuiToolTip` around any item that needs a tooltip. Set the `content` and, optionally, the `title`. The `position` prop takes a suggested position. The tooltip moves if it gets too close to the edge of the screen.

Use `offset` to adjust the distance between the tooltip and its anchor. The default is `16`.

### Wrapping components

`EuiToolTip` wraps its children in a `span` with `display: inline-block`. If you wrap a block-level child, such as a `div`, you may need to set `display="block"`. The resulting DOM may violate the HTML5 spec.

`EuiToolTip` also applies `onFocus` and `onBlur` to the cloned child. If you pass a custom component, make sure it applies these props to its root element. The best way is to follow EUI's guidelines on [pass-through props](https://github.com/elastic/eui/blob/main/wiki/contributing-to-eui/developing/props.md#pass-through-props).

### Tooltip on a fixed element

Tooltips also work on `position: fixed` elements. Set `repositionOnScroll` so the tooltip realigns to the fixed anchor on scroll.

### Screen reader output

By default, `EuiToolTip` links its content to the anchor with `aria-describedby`. Screen readers announce both the accessible label of the anchor and the tooltip content. This is correct when the tooltip gives context that the label does not.

When the tooltip content exactly duplicates the accessible label of the anchor, set `disableScreenReaderOutput`. For example, an icon button has an `aria-label` of "Edit" and a tooltip that also says "Edit". Without the prop, a screen reader announces "Edit. Edit". With it, it announces "Edit".

### Disabled elements

This guidance is in beta.

Natively `disabled` elements are removed from the tab order. Keyboard users cannot focus them, so they cannot find the tooltip. For EUI button components, use `hasAriaDisabled` instead of `disabled`. It renders the same disabled look and keeps the element focusable.

For non-EUI elements and custom components, use `aria-disabled="true"` instead of the native `disabled` attribute. This keeps the element focusable and still tells assistive technology that it is disabled. Also set `pointer-events: none` to prevent mouse interactions.

The example below shows tooltips on an `EuiButton` and an `EuiButtonIcon` with `hasAriaDisabled`.

<!-- eui-story id="display-euitooltip--disabled" label="EuiToolTip on disabled button" height="120" -->

## Guidelines

### Accessibility requirements

#### Tooltip anchor

Tooltips must be anchored to focusable elements. If you use a non-interactive tag, such as `span` or `EuiText`, add `tabIndex={0}`. It is better to use an interactive element, such as `EuiButton`, for built-in accessibility.

#### Tooltip content

Put only plain text in tooltips. Tooltip content is not reachable by keyboard, so links, buttons and inputs inside it are inaccessible. This violates [WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html) and [WCAG 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG21/Understanding/content-on-hover-or-focus.html). Use a [popover](/docs/components/popover/) for content that needs interaction.

## API

<!-- eui-api definitions="EuiToolTip:tool_tip/tool_tip" -->

## Related guidance

- [Icon tip](/docs/components/icon-tip/)
- [Popover](/docs/components/popover/)
