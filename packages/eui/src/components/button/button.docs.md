---
title: Button
description: 'The main action control. Choose by how prominent the action is, and label and state it accessibly.'
docs_path: button
---

# Button

Buttons enable user actions and are crucial for forms, modals, toolbars and interactive pages. Use `EuiButton` for primary and secondary actions.

The best combination of type, size, color and state depends on placement, prominence and state.

<!-- eui-story id="navigation-euibutton--playground" label="EuiButton" height="68" controls="fill,color,size,isLoading" -->

## Usage

### Primary and secondary actions

Secondary actions use the default button, where `fill` is `false`. It strikes a balance between visibility and visual noise, and can be used alongside primary actions. Primary actions (CTAs) use a filled button (`fill`).

For tertiary or low-prominence actions use [`EuiButtonEmpty`](/docs/components/button-empty/). For icon-only buttons use [`EuiButtonIcon`](/docs/components/button-icon/).

<!-- eui-story id="navigation-euibutton--primary-and-secondary" label="Primary and secondary" height="68" -->

### Button as link

Use `EuiButton` for actions and `EuiLink` for text-based navigation. Buttons and links have different semantic and technical implications.

Buttons accept `href` (renders an `<a>`) or `onClick` (renders a `<button>`). Using both at once is generally not recommended. If you are creating a purely text-based link, use `EuiLink`.

:::{note} React Router
For more specific information on how to integrate EUI buttons with react-router, see this [wiki page](https://github.com/elastic/eui/blob/main/wiki/consuming-eui/react-router.md#how-react-router-works).
:::

### Color and semantic

Buttons come in various colors, with `primary`, `text` or `danger` being typical choices. `primary` is the default. `danger`, `warning` and `success` buttons convey specific meanings:

- `danger`: negative, destructive action, critical attention.
- `warning`: caution, extra attention.
- `success`: positive, successfully completed action, least attention.

Avoid direct use of semantic buttons unless they are part of existing EUI components. Direct use of `danger` (red) buttons is limited to confirming destructive outcomes, like deleting data, to maintain its elevated meaning. `success` (green) buttons indicate unsaved or unprocessed changes (draft or dirty state) to mitigate work loss. The `accent`, `warning`, `neutral` and `risk` colors exist to serve other EUI components. Don't use them for standalone buttons.

Do not rely solely on color for meaning. Include a label or icon for accessibility and clarity.

<!-- eui-story id="navigation-euibutton--colors" label="Colors" height="68" -->

### Text color variant

Use the `text` color on action-heavy UIs to reduce visual noise. This variant has a unique bordered appearance for dense screens with many inputs, buttons and tabular content, where shaded buttons would create visual clutter. See [Combining buttons](#combining-buttons) for how to combine variants.

<!-- eui-story id="navigation-euibutton--text-color" label="Text color" height="60" -->

### Size

Buttons default to a medium (`m`) size, suitable for most cases. Small (`s`) and extra small (`xs`) are also available. Stick with the default size unless necessary. Use `xs` with `EuiButtonEmpty` and `EuiButtonIcon`.

Do not mix button sizes within a group or row. Keep a consistent height.

<!-- eui-story id="navigation-euibutton--sizes" label="Sizes" height="68" -->

- Use `s` buttons in small containers, popovers, toasts, filter bars and compressed forms for constrained spaces, not for subjective design preferences.
- Use `xs` buttons for supplementary information alongside actions or within forms (see the [help content](/docs/patterns/help-content/) guidelines). They are also used within other EUI components.

Don't mix sizes and colors to style one group. A filled `m` button next to a `danger` `xs` icon button is harder to read than a filled primary button paired with an empty, same-colored `m` button.

### Width

Button width is generally determined by content (label, icon, padding). Icon-only buttons are smaller and square. EUI does not set a default minimum width, but you can apply one with `minWidth`.

Use `fullWidth` buttons primarily in narrow forms or for mobile responsiveness. Use them sparingly in larger desktop viewports. Don't make buttons unnecessarily wide in larger viewports.

<!-- eui-story id="navigation-euibutton--full-width" label="Full width" height="68" -->

### Disabled

Show a button in a disabled state when the action cannot be performed due to permissions, licensing or data issues (for example invalid input).

Consider whether the user needs to know the button exists. Showing it indicates potential actions, while hiding it may leave the user unaware of them. Only hide buttons when the action's potential is immaterial. Do not show disabled buttons if the user is unlikely to perform the action.

All button types have the same disabled state. Users can't discover why a disabled button is unavailable, so explain it in nearby text.

<!-- eui-story id="navigation-euibutton--disabled" label="Disabled" height="68" -->

### Disabled and focusable

:::{note} Natively disabled buttons are not focusable
By default, `isDisabled` or `disabled` renders the native `disabled` attribute, which makes the button unfocusable.
:::

For accessibility, you may want a button to look disabled but stay focusable, for example to give context in a tooltip. Set `hasAriaDisabled` to change the native disabled behavior to a custom one. It renders a visually identical disabled button that remains focusable.

:::{warning} `hasAriaDisabled` is a new, experimental prop
Its behavior may change based on feedback and testing.
:::

The key implementation differences of `hasAriaDisabled`:

- It uses `aria-disabled="true"` instead of the native `disabled` attribute as the semantic state indicator.
- It manually unsets mouse and (most) keyboard event handlers to replicate the native disabled behavior.
- It preserves focus events (`onFocus`, `onBlur`) and selected key events for navigation (`Tab`, `Escape`).

The example below compares both.

<!-- eui-story id="navigation-euibutton--aria-disabled" label="EuiButton nested" height="68" -->

#### CSS selector

:::{important} CSS selector `:disabled` does not apply
With `hasAriaDisabled={true}`, CSS selectors that rely on `:disabled` will not apply. Use `[aria-disabled="true"]` instead.
:::

To streamline this, EUI provides the `euiDisabledSelector` variable (for CSS-in-JS), which combines the `:disabled` and `[aria-disabled="true"]` selectors.

```tsx
import { euiDisabledSelector } from '@elastic/eui';
import { css } from '@emotion/react';

const styles = css`
  ${euiDisabledSelector} {
    cursor: not-allowed;
  }

  &:not(${euiDisabledSelector}) {
    cursor: default;
  }
`;
```

#### Test matchers

:::{important} Default `disabled` test matchers fail
With `hasAriaDisabled={true}`, test frameworks that rely on the native `disabled` attribute will fail. Adjust your assertions accordingly.
:::

EUI provides alternative matchers for a few common test frameworks.

##### Jest DOM

Use `.toBeEuiDisabled()` instead of `.toBeDisabled()`.

```tsx
// setup file
import { setupEuiMatchers } from '@elastic/eui/lib/test/rtl/matchers';

setupEuiMatchers();

// usage
const { getByTestSubject } = render(
  <EuiButton isDisabled hasAriaDisabled data-test-subj="button">
    button label
  </EuiButton>
);

expect(getByTestSubject('button')).toBeEuiDisabled();
```

##### Cypress

Use `.should('be.euiDisabled')` instead of `.should('be.disabled')`.

```tsx
// setup file
import { setupEuiCypressMatchers } from '@elastic/eui/lib/test/cypress/matchers';

setupEuiCypressMatchers();

// usage
cy.mount(<EuiButton isDisabled hasAriaDisabled data-test-subj="button" />);
cy.get('[data-test-subj="button"]').should('be.euiDisabled');
```

##### Enzyme (legacy)

Use `.toHaveEuiDisabledProp()` instead of `.props().disabled`.

```tsx
// setup file
import { setupEuiEnzymeMatchers } from '@elastic/eui/lib/test/enzyme/enzyme_matchers';

setupEuiEnzymeMatchers();

// usage
import { findTestSubject } from '@elastic/eui/lib/test';

const component = mount(<EuiButton isDisabled hasAriaDisabled data-test-subj="button" />);

expect(findTestSubject(component, 'button').props()).toHaveEuiDisabledProp();
```

### Loading

Always consider the loading state of a button, because of potential performance slowdowns. Not handling it can lead to extra clicks and user frustration.

Set `isLoading` to show a loading spinner. It adds a spinner, or swaps an existing icon for one, and disables the button. Renaming the button to "Loading..." is good practice. All button types have the same loading state.

<!-- eui-story id="navigation-euibutton--loading" label="Loading" height="68" -->

### Additional icons

Icons can serve as an addition to the text label to emphasize actions, but use them sparingly. Icons work best on labels for binary actions, such as "Create" and "Delete", or final actions, such as "Save".

<!-- eui-story id="navigation-euibutton--with-icon" label="With icon" height="68" -->

- Do: use an arrow to show there are more items to fill out ("Continue" with `chevronSingleRight` on the right) and a check icon for the final action ("Save and complete" with `check`).
- Don't: add an unnecessary icon. It distracts the user, especially when it is on the right and hard to interpret ("Create index pattern" with `indexOpen`).

### Toggle button

Create toggle buttons with `EuiButton`, `EuiButtonEmpty` or `EuiButtonIcon`, using state management for the visual changes.

If the button's readable text (children or `aria-label`) changes when toggling, no additional accessibility concern exists.

If only the visual appearance changes, use `isSelected`, which sets `aria-pressed` with a boolean for on and off states. All EUI button types provide `isSelected`.

The example below shows both. The first button changes its text. The second changes only its look.

<!-- eui-story id="navigation-euibutton--toggle" label="EuiButton toggle" height="68" -->

:::{accessibility}
Do not add `aria-pressed` or `isSelected` if the readable text changes.
:::

### Popover buttons

Combine multiple actions into a single button with a popover menu to reduce group size. Don't show many separate buttons, such as "Copy", "Edit" and "Share" side by side. When there are many buttons, none of them stand out.

## Guidelines

### Style

:::{warning} Do not override button styles
EUI provides properties to manage color, size, and state to cover various use cases, ensuring consistent interactions.
:::

### Button labels

Labels should clearly indicate the action. Use action words and an object if the context isn't clear (for example "Create dashboard"). Labels should not exceed three words. Longer labels may work better as text links.

#### Preferred words

- **Add X**: establishes a new relationship (for example "Add visualization"). Always followed by an object. Opposite: Remove.
- **Cancel**: stops an action without saving. Never red. Always an empty button.
- **Create X**: creates a new object (for example "Create pipeline"). Always followed by an object. Opposite: Delete.
- **Delete N items**: permanently deletes data. Opposite: Create. Not to be confused with Remove.
- **Remove X**: removes a relationship without permanently deleting data (for example "Remove visualization"). Opposite: Add.
- **Save** / **Save and complete**: carries out pending changes (for example "Save edits"). Can be green if it is the final save action. Not to be confused with Add.

#### Words to be avoided

- **New**: use "Add" or "Create".
- **Ok**: use action-specific words.
- **Yes / No**: use words that clearly explain the action.

### Combining buttons

Primary and secondary actions typically use filled and default styles. Display one primary action button per layout to signal its importance. Not every page requires one. Use default buttons for secondary prominence: less prominent than primary CTAs, but still visually distinct. They can be used in layouts without a CTA.

- Do: use only one filled button per layout, the one you want the user to eventually complete.
- Don't: use many primary buttons. It confuses the user.

Buttons adjacent to a primary CTA should be tertiary, presented as empty buttons. Tertiary actions are less consequential: they exit the flow or don't change data.

Do not use all three styles in the same button group. When multiple actions are grouped, use either secondary (default) or tertiary (`EuiButtonEmpty`) styles. Avoid mixing default or empty buttons with icon-only buttons in one row.

<!-- eui-story id="navigation-euibutton--save-and-cancel" label="Save and cancel" height="68" -->

- Do: stick to the default pattern, a filled primary button paired with an empty, same-colored button ("Save" and "Cancel").
- Don't: mix colors and sizes. Readability suffers with a filled "Save", a default "Cancel" and a small filled `danger` "Delete".

Use the `text` color for buttons on visually dense screens. It reduces visual noise and emphasizes key actions, especially when primary or secondary CTAs are present.

### Placement and order

Place buttons on the right in restricted-width containers (modals, popovers, bottom bars, flyouts). The user path is left to right and top to bottom, in a Z-shaped pattern. Place primary actions at the bottom right, where users finish scanning.

- Do: place the primary action at the bottom right with the secondary action on its left in modals.
- Do: always position buttons to the right in popovers.

Place buttons on the left in unrestricted, large-width spaces (page forms). Content is typically anchored left, with a top-to-bottom, F-shaped scanning pattern. Place primary actions at the bottom left, where users finish scanning. In left-aligned layouts, the primary button is the leftmost. In right-aligned layouts, it is the rightmost.

- Do: put the primary action in the leftmost position so the user's eye never has to leave one side.
- Don't: put the actions far away from the content.

Button placement should always reflect the surrounding context. Place the primary action (for example "Create") in the top-right corner near the page title when the view contains structured content. In empty states, where space is limited and the focus is on guiding the user, center-align both the title and the primary action.

- Do: if the action relates to the page title, place the primary button in the upper right.
- Do: center-align the title and primary action when content is minimal and vertically constrained.

### Save button

Save buttons are specific to CRUD operations. "Save" is recommended for permanently saving data, rather than "Update", "Create" or "Apply". Reserve "Apply" for temporary changes.

The save button should be the most dominant action, consistent across contexts. Use `fill` and the `primary` color, and include a noun in the label (for example "Save dashboard"). An icon is typically not needed. A save button is visually dominant already, so rely on the label alone to avoid inconsistency. Exceptions exist, such as `EuiInlineEdit`, which offers a save action without a label. See also [Save buttons](/docs/patterns/save-buttons/).

- Do: make "Save" the clear dominant action within a group (tertiary, secondary, then filled "Save").
- Don't: demote "Save" to a default button next to "Cancel" and call it "Apply". Even with only two buttons, "Save" should still be the primary action.

## API

<!-- eui-api definitions="EuiButton:button/button" -->

## Related guidance

- [Button empty](/docs/components/button-empty/)
- [Button icon](/docs/components/button-icon/)
- [Link](/docs/components/link/)
- [Save buttons](/docs/patterns/save-buttons/)
