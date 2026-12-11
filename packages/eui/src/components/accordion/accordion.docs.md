---
title: Accordion
description: 'A bare, collapsible section. A button toggles its content open and closed.'
docs_path: accordion
---

# Accordion

`EuiAccordion` shows or hides content when its button is clicked. It has minimal styles. The only enforced style is the caret icon that shows the item can open.

<!-- eui-story id="layout-euiaccordion--documentation" label="EuiAccordion" height="120" -->

## Usage

- `buttonContent` sets the clickable area. `id` is required.
- Use `initialIsOpen` to open it on first render.
- To control the state, set `forceState` (`'open'` or `'closed'`) and handle `onToggle`. It gets `true` when the accordion is open.
- Use `extraAction` for an action beside the button, like delete. It is separate from the toggle, which keeps it accessible.
- Use `isLoading` when content is not ready. It replaces `extraAction` with a spinner. Set `isLoadingMessage` to `true` or a node to also replace the content with a message.
- Use `isDisabled` to block toggling. Pair it with `initialIsOpen`, for example to keep an invalid field visible.
- Change the arrow with `arrowDisplay`: `'left'`, `'right'` or `'none'`.
- If content changes height while open, the accordion resizes.
- Style with `className`, `buttonClassName` and `buttonContentClassName`. Set padding with `paddingSize` and `borders`.

## Guidelines

- Add an `EuiSpacer` between accordions in a group.
- When disabling based on user input, explain why with help or error text.
- For interactive content in `buttonContent` (links, buttons, inputs), set `buttonElement="div"`. Call `e.stopPropagation()` on those elements to stop them toggling the accordion.
- A `buttonElement` other than `button` forces the arrow to show. The accordion needs a focusable button.
- For forms, set `element="fieldset"`. The button then renders as a `legend`.

## API

<!-- eui-api definitions="EuiAccordion:accordion/accordion" -->

## Related guidance

- [Spacer](/docs/components/spacer/)
- [Collapsible nav](/docs/components/collapsible-nav/)
