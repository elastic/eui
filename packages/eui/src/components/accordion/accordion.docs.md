---
title: Accordion
description: 'A bare, collapsible section. A button toggles its content open and closed.'
docs_path: accordion
---

# Accordion

`EuiAccordion` shows or hides content when its button is clicked. It has minimal styles. The only enforced style is the caret icon that shows the item can open.

<!-- eui-story id="layout-euiaccordion--documentation" label="EuiAccordion" height="120" controls="arrowDisplay,isDisabled" -->

## Usage

### Open and closed state

Set `initialIsOpen` to open the accordion on first render. To control the state yourself, set `forceState` to `'open'` or `'closed'` and handle `onToggle`. It receives `true` when the accordion opens. The example below toggles it from a button outside the accordion.

<!-- eui-story id="layout-euiaccordion--documentation-controlled" label="EuiAccordion controlled" height="100" -->

### Extra actions and loading

Use `extraAction` for an action beside the button, such as delete. It sits outside the toggle, so it stays accessible.

When content is not ready, set `isLoading`. It replaces `extraAction` with a spinner. Set `isLoadingMessage` to `true` or a node to also replace the content with a message.

### Disabled state

`isDisabled` blocks toggling. Pair it with `initialIsOpen` to keep a section open, for example an invalid field that needs attention.

### Height and styling

If content changes height while open, the accordion resizes.

Style it with `className`, `buttonClassName` and `buttonContentClassName`. Set padding with `paddingSize` and `borders`.

## Guidelines

### Spacing

Add an `EuiSpacer` between accordions in a group.

### Disabling

:::{accessibility} Accessibility recommendation
When you disable the accordion based on user input, add further explanation with help or error text.
:::

### Interactive content in the button

For links, buttons or inputs inside `buttonContent`, set `buttonElement="div"`. Call `e.stopPropagation()` on those elements so they don't toggle the accordion. The example below uses a button in the trigger.

<!-- eui-story id="layout-euiaccordion--documentation-interactive-button-content" label="EuiAccordion interactive trigger" height="68" -->

:::{accessibility} Accessibility requirement
Accordions need a focusable button. Setting `buttonElement` to anything other than `button` forces the arrow to show.
:::

### Forms

For forms, set `element="fieldset"`. The button then renders as a `legend`.

## API

<!-- eui-api definitions="EuiAccordion:accordion/accordion" -->

## Related guidance

- [Spacer](/docs/components/spacer/)
- [Collapsible nav](/docs/components/collapsible-nav/)
