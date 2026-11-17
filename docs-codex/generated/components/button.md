---
description: "Choose and configure EUI buttons for clear, accessible actions."
navigation_title: "Button"
---

<!-- GENERATED FILE. DO NOT EDIT. -->

# Button

Buttons trigger actions. Use `EuiButton` for primary and secondary actions, `EuiButtonEmpty` for lower-prominence actions, and `EuiButtonIcon` only when a familiar icon communicates the action without visible text.

## Choose a button

- Use one filled `EuiButton` for the primary action in a layout.
- Use an unfilled `EuiButton` for a secondary action.
- Use `EuiButtonEmpty` for tertiary actions such as cancel, close, filter, or refresh.
- Use `EuiButtonIcon` for compact, universally understood actions. Give it an `aria-label` and wrap it in `EuiToolTip`.
- Use `EuiLink` instead when navigating through text.

## Interactive examples

The Storybook playgrounds are the canonical executable examples. Use their controls to inspect colors, sizes, icons, loading, selected, and disabled states.

### Regular button

**Interactive example:** [EuiButton playground](https://eui.elastic.co/storybook/index.html?path=/story/navigation-euibutton--playground)

### Empty button

**Interactive example:** [EuiButtonEmpty playground](https://eui.elastic.co/storybook/index.html?path=/story/navigation-euibuttonempty--playground)

### Icon button

**Interactive example:** [EuiButtonIcon playground](https://eui.elastic.co/storybook/index.html?path=/story/navigation-euibuttonicon--playground)

## Accessibility

Button labels should describe the action, generally with a verb and an object such as “Create dashboard.” Do not rely on color alone to communicate meaning.

Icon-only buttons require an `aria-label`. Add an `EuiToolTip` for sighted users, and set `disableScreenReaderOutput` when the tooltip repeats the accessible label.

Native disabled buttons cannot receive focus. Use `hasAriaDisabled` only when a disabled action must remain focusable to expose supporting context.

## API reference

API details for `EuiButton`, `EuiButtonEmpty`, `EuiButtonIcon` are available in the [public EUI API tables](https://eui.elastic.co/docs/components/navigation/buttons/button/#props).

## Related guidance

- [Save button patterns](https://eui.elastic.co/docs/patterns/save-buttons/)
- [Tooltip](https://eui.elastic.co/docs/components/display/tooltip/)
