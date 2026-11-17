---
description: "Choose the right button, establish action hierarchy, and provide accessible labels and states."
navigation_title: "Button"
---

<!-- GENERATED FILE. DO NOT EDIT. -->

# Button

Buttons trigger actions. Choose a button by the action's prominence and available space—not visual preference.

## Types

- `EuiButton`: primary and secondary actions. Use `fill` for the single highest-priority action in a region.
- `EuiButtonEmpty`: tertiary and low-prominence actions such as cancel, close, filter, or refresh.
- `EuiButtonIcon`: compact actions whose icons are familiar without visible text.
- `EuiLink`: navigation within prose. Do not use a button for navigation merely to change its appearance.

### Regular button

Use `EuiButton` when the action should remain clearly visible. Keep one filled primary action per form, modal, or page section. Render peer actions unfilled so the hierarchy remains clear.

The playground is the canonical executable example. Use its controls to inspect color, size, icon, loading, selected, disabled, and full-width states.

**Interactive example:** [EuiButton playground](https://eui.elastic.co/storybook/index.html?path=/story/navigation-euibutton--documentation)

### Empty button

Use `EuiButtonEmpty` when the action is useful but should not compete with the primary or secondary action. Common uses include cancel, dismiss, refresh, and toolbar actions.

**Interactive example:** [EuiButtonEmpty playground](https://eui.elastic.co/storybook/index.html?path=/story/navigation-euibuttonempty--documentation)

### Icon button

Use `EuiButtonIcon` only when space is constrained and the icon is widely understood. Prefer a visible text label when an icon could be ambiguous.

**Interactive example:** [EuiButtonIcon playground](https://eui.elastic.co/storybook/index.html?path=/story/navigation-euibuttonicon--documentation)

## Usage

### Loading and disabled states

Use `isLoading` after activation when the action is in progress. Preserve the button width and prevent duplicate submission.

Native disabled buttons cannot receive focus. Prefer explaining unavailable actions in nearby text. Use `hasAriaDisabled` only when the control must remain focusable to expose supporting context.

### Accessibility

Icon-only buttons require an `aria-label`. Add an `EuiToolTip` for sighted users and set `disableScreenReaderOutput` when the tooltip repeats the accessible label. Do not rely on color or position alone to communicate purpose.

## Guidelines

### Action hierarchy

- Place the primary action last in left-to-right button groups.
- Do not show multiple filled buttons in one decision area.
- Keep destructive actions visually distinct, but use danger styling only when the action can cause meaningful data loss.
- Keep labels and hierarchy stable while requests are loading.
- Use full-width buttons only when the surrounding layout requires it, typically on narrow screens.

### Labels

- Start with a specific verb: “Create dashboard,” “Save changes,” or “Delete connector.”
- Describe the immediate result, not a vague intent such as “Continue” when a more specific label is available.
- Keep labels short; move supporting explanation outside the button.
- Do not repeat an adjacent heading or icon without adding meaning.

## API

API details for `EuiButton`, `EuiButtonEmpty`, `EuiButtonIcon` are available in the [public EUI API tables](https://eui.elastic.co/docs/components/button/#api).

## Related guidance

- [Save buttons](https://eui.elastic.co/docs/patterns/save-buttons/) — Choose consistent button types, styles, labels, and icons for create and save actions.
- [Tooltip](https://eui.elastic.co/docs/components/display/tooltip/) — Add short, non-essential contextual information to an interface.
