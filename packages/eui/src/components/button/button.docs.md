---
title: Button
description: "Choose and configure EUI buttons for clear, accessible actions."
navigation_title: "Button"
public_path: /docs/components/navigation/buttons/button/
codex_path: components/button.md
website_partial: packages/website/docs/components/navigation/buttons/_button_colocated.generated.mdx
---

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

<!-- eui-story id="navigation-euibutton--playground" label="EuiButton playground" -->

### Empty button

<!-- eui-story id="navigation-euibuttonempty--playground" label="EuiButtonEmpty playground" -->

### Icon button

<!-- eui-story id="navigation-euibuttonicon--playground" label="EuiButtonIcon playground" -->

## Accessibility

Button labels should describe the action, generally with a verb and an object such as “Create dashboard.” Do not rely on color alone to communicate meaning.

Icon-only buttons require an `aria-label`. Add an `EuiToolTip` for sighted users, and set `disableScreenReaderOutput` when the tooltip repeats the accessible label.

Native disabled buttons cannot receive focus. Use `hasAriaDisabled` only when a disabled action must remain focusable to expose supporting context.

## API reference

<!-- eui-api components="EuiButton,EuiButtonEmpty,EuiButtonIcon" -->

## Related guidance

- [Save button patterns](https://eui.elastic.co/docs/patterns/save-buttons/)
- [Tooltip](https://eui.elastic.co/docs/components/display/tooltip/)
