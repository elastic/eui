---
title: Accordion
description: 'A bare, collapsible section. A button toggles its content open and closed.'
docs_path: accordion
---

# Accordion

`EuiAccordion` shows or hides content when its button is clicked. It has minimal styles on purpose, so you can style it as you need (see [Styled for forms](#styled-for-forms)). The only enforced style is the caret icon that shows the item can open.

`buttonContent` defines the clickable area. On click, the accordion shows its children and animates to their height.

<!-- eui-story id="layout-euiaccordion--basic" label="EuiAccordion" height="120" controls="arrowDisplay,isDisabled" -->

## Usage

### Arrow display

The arrow shows the current state (open or not) and points to the trigger text. To move it or hide it, set `arrowDisplay` to `'right'` or `'none'`. Hiding the arrow is only supported when `buttonElement` is the default `button` (see [Interactive content in the trigger](#interactive-content-in-the-trigger)).

### Opened on initial render

Set `initialIsOpen` to open the accordion when it first renders.

<!-- eui-story id="layout-euiaccordion--initially-open" label="EuiAccordion initially open" height="68" -->

### Controlling toggled state

The component keeps its open and closed state internally. To control it yourself, use:

- `forceState`: `'open'` or `'closed'`.
- `onToggle`: a callback that receives `true` when the accordion is open.

Update your state in `onToggle` so the accordion and your own controls stay in sync. The example toggles the accordion from a button group outside of it.

<!-- eui-story id="layout-euiaccordion--controlled" label="EuiAccordion controlled" height="100" -->

### Extra actions

Use `extraAction` to show an action on the right of the accordion. It is usually a delete button, but it can be anything. The action is separate from the click target that expands the accordion. This is needed to make it accessible.

<!-- eui-story id="layout-euiaccordion--with-extra-action" label="EuiAccordion with extra action" height="60" -->

### Loading state

Set `isLoading` when not all of the accordion's content is ready yet. It replaces the content of `extraAction` with a loading spinner.

`isLoadingMessage` manages the content of the accordion while loading. It is `false` by default and the content stays unchanged. Set it to `true` to show a default loading message, or pass a node to show a custom one.

<!-- eui-story id="layout-euiaccordion--loading" label="EuiAccordion loading" height="72" controls="isLoading" -->

### Disabled state

You may want to prevent users from closing the accordion. For example, when a form field shows an error, an open accordion that can't be closed helps users find and fix the error.

`isDisabled` disables interaction on the button and the arrow. Use it together with `initialIsOpen` to get this effect.

<!-- eui-story id="layout-euiaccordion--disabled" label="EuiAccordion disabled" height="68" -->

:::{accessibility} Accessibility recommendation
When you disable accordions based on user input, add further explanation with help or error text.
:::

### When content changes dynamically

If the content changes height while the accordion is open, the accordion resizes to match.

<!-- eui-story id="layout-euiaccordion--dynamic-content" label="EuiAccordion with changing content" height="156" -->

### Padding and borders

The accordion has no padding or borders by default. Set the padding of the content with `paddingSize`. Use `buttonProps.paddingSize` (`'s'`, `'m'` or `'l'`) for the trigger. There is no padding on the side closest to the arrow. Set `borders` to `'horizontal'` or `'all'` to add borders.

<!-- eui-story id="layout-euiaccordion--padding-and-borders" label="EuiAccordion padding and borders" height="134" controls="borders,paddingSize" -->

### Custom styles

Apply classes with `className` (the entire accordion), `buttonClassName` (the clickable area) and `buttonContentClassName` (the content of the trigger). To truncate a long title, set `buttonContentClassName="eui-textTruncate"`.

<!-- eui-story id="layout-euiaccordion--truncated-title" label="EuiAccordion truncated title" height="52" -->

## Guidelines

### Multiple accordions

You can use any number of accordions to show them as a group. Because of the bare styles, put an `EuiSpacer` between the accordions. Set the padding inside each accordion with `paddingSize`.

Accordions can be nested. The outer content area grows when the inner accordion opens.

<!-- eui-story id="layout-euiaccordion--multiple-accordions" label="EuiAccordion multiple" height="92" -->

### Interactive content in the trigger

Links, buttons or form elements in `buttonContent` cause problems with the wrapping `button` element. To fix this, set `buttonElement="div"`.

If the interactive content should not expand the accordion, call `e.stopPropagation()` on that element yourself.

<!-- eui-story id="layout-euiaccordion--interactive-button-content" label="EuiAccordion interactive trigger" height="68" -->

:::{accessibility} Accessibility requirement
Accordions need a focusable button. Setting `buttonElement` to anything other than `button` forces the arrow to show.
:::

### Styled for forms

Accordions are unstyled by default, but `EuiAccordion` supports padding sizes and borders, and lets you pass your own CSS. For a form, combine `borders="horizontal"`, `paddingSize`, `buttonProps={{ paddingSize: 'm' }}` and a trigger with an icon, a title and a description.

To make the `extraAction` appear only on hover or focus, give it `opacity: 0` and set `opacity: 1` on `:focus` and on `.euiAccordion:hover &`. This reduces visual noise when many accordions are in a row. Wrap the transition in `euiCanAnimate`.

For better accessibility and DOM structure, set `element="fieldset"`. The accordion renders as a `fieldset` and `buttonElement` changes to `legend` automatically.

<!-- eui-story id="layout-euiaccordion--styled-for-forms" label="EuiAccordion styled for forms" height="198" -->

## API

<!-- eui-api definitions="EuiAccordion:accordion/accordion" -->

## Related guidance

- [Spacer](/docs/components/spacer/)
- [Collapsible nav](/docs/components/collapsible-nav/)
