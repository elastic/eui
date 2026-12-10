# `@elastic/eslint-plugin-eui`

This package contains an eslint plugin that enforces some default rules for using EUI.

## Setup

1. Install `@elastic/eslint-plugin-eui` as a dev dependency.
2. Extend `plugin:@elastic/eui/recommended` in your ESLint config.

## Rules

### `@elastic/eui/href-or-on-click`

`<EuiButton />` should either be a button or a link, for a11y purposes. When given an `href` the button behaves as a link, otherwise an `onClick` handler is expected and it will behave as a button.

### `@elastic/eui/href-or-on-click`

`<EuiButton />` should either be a button or a link, for a11y purposes. When given an `href` the button behaves as a link, otherwise an `onClick` handler is expected and it will behave as a button.

In some cases it makes sense to disable this rule locally, such as when <kbd>cmd</kbd> + click should open the link in a new tab, but a standard click should use the `history.pushState()` API to change the URL without triggering a full page load.

**Exception**: `EuiLink` has to be provided with both `onClick` and `href` so that it renders as an anchor and support Ctrl/Cmd+Click to open in a new tab, and other standard link interactions. See `@elastic/eui/require-href-for-link`.

### `@elastic/eui/no-restricted-eui-imports`

At times, we deprecate features that may need more highlighting and/or that are not possible to annotate with JSDoc `@deprecated`, e.g. JSON token imports: `@elastic/eui/dist/eui_theme_*.json` (for context: https://github.com/elastic/kibana/issues/199715#json-tokens).

We don't use `no-restricted-imports` because ESLint doesn't allow multiple error levels at once and it may conflict with the consumer's existing ESLint configuration for that rule. We need to assure that our rule will produce a warning (as a recommendation).

All deprecations still must follow our [deprecation process](../../wiki/eui-team-processes/deprecations.md).

### `@elastic/eui/no-deprecated-icon-aliases`

Disallows deprecated EUI icon aliases that still render. It automatically
replaces them with their supported icon handles.

The rule checks static icon names, including both branches of `? :` and the
operands of `&&`, `||`, and `??`, in:

- JSX props ending in `IconType` on any component, so wrappers that forward
  them to EUI are covered
- the `type` prop on `EuiIcon` and `EuiIconTip`, and component-specific icon
  props such as `timelineAvatar`, `icon`, `logo`, `iconLeft`, and `iconRight` on
  components imported from `@elastic/eui`
- `iconType` keys in object literals, such as context menu items and table
  actions. Other keys, like `icon` or `triggerIconType`, are skipped because they
  often hold non-EUI values.

See the full table of icon replacements here: https://github.com/elastic/eui/issues/9561

### `@elastic/eui/no-deprecated-flyout-max-width`

Disallows boolean values for the `maxWidth` prop of `EuiFlyout` and `EuiFlyoutResizable`. Resizing only reads a numeric `maxWidth`, and both boolean values are redundant or have an exact numeric equivalent.

- `maxWidth={false}` is the default. The rule removes the prop.
- `maxWidth={true}` keeps the built-in cap of the flyout's size. When `size` is a static `"s"`, `"m"` or `"l"`, or is unset, the rule reports the theme breakpoint to pass, such as `euiTheme.breakpoint.m`, and the autofix writes its current value: `575`, `768` or `992`. For `s`, that is 172px wider than the current cap of 403px, because 403px has no theme token. A fixer can't add a `useEuiTheme()` call, so switch the literal to the token afterward. When `size` is a static `"fill"` or a custom width, `true` has no effect and the rule removes the prop.

- On a resizable flyout (`EuiFlyoutResizable`, or a `resizable` prop that is not `false`), the rule reports `maxWidth={true}` without a fix. There, `true` keeps the initial width within the size's cap but never limited dragging. A numeric `maxWidth` keeps the initial cap and also adds a drag limit. Removing the prop drops the initial cap. Choose which behavior you want.

The rule only reports a static `true` or `false`. It reports without a fix when `size` is dynamic or the element has a spread attribute, because the spread can set `size` or `maxWidth`. It skips dynamic values such as `maxWidth={isMobile ? false : 1180}`.

### `@elastic/eui/no-removed-icons`

Disallows icon names that were removed from EUI. `EuiIcon` treats an unknown
name as an image URL, so a removed name renders as a broken image without a
console error. It checks the same props as
`@elastic/eui/no-deprecated-icon-aliases` and automatically replaces removed
names with their supported icon handles.

It's a separate rule so it can be an error while deprecated aliases stay
warnings.

### `@elastic/eui/no-css-color`

This rule warns engineers to not use literal css color in the codebase, particularly for CSS properties that apply color to either the html element or text nodes, but rather urge users to defer to using the color tokens provided by EUI.

This rule kicks in on the following JSXAttributes; `style`, `className` and `css` and supports various approaches to providing styling declarations.

#### Example

The following code:

```tsx
// Filename: /x-pack/plugins/observability_solution/observability/public/my_component.tsx

import React from 'react';
import { EuiText } from '@elastic/eui';

function MyComponent() {
    return (
        <EuiText style={{ color: 'red' }}>You know, for search</EuiText>
    )
}
```

```tsx
// Filename: /x-pack/plugins/observability_solution/observability/public/my_component.tsx

import React from 'react';
import { EuiText } from '@elastic/eui';

function MyComponent() {

    const style = {
        color: 'red'
    }

    return (
        <EuiText style={{ color: style.color }}>You know, for search</EuiText>
    )
}
```

```tsx
// Filename: /x-pack/plugins/observability_solution/observability/public/my_component.tsx

import React from 'react';
import { EuiText } from '@elastic/eui';

function MyComponent() {
    const colorValue = '#dd4040';

    return (
        <EuiText style={{ color: colorValue }}>You know, for search</EuiText>
    )
}
```

will all raise an eslint report with an appropriate message of severity that matches the configuration of the rule, further more all the examples above
will also match for when the attribute in question is `css`. The `css` attribute will also raise a report the following cases below;

```tsx
// Filename: /x-pack/plugins/observability_solution/observability/public/my_component.tsx

import React from 'react';
import { css } from '@emotion/css';
import { EuiText } from '@elastic/eui';

function MyComponent() {
    return (
        <EuiText css={css`color: '#dd4040' `}>You know, for search</EuiText>
    )
}
```

```tsx
// Filename: /x-pack/plugins/observability_solution/observability/public/my_component.tsx

import React from 'react';
import { EuiText } from '@elastic/eui';

function MyComponent() {
    return (
        <EuiText css={() => ({ color: '#dd4040' })}>You know, for search</EuiText>
    )
}
```

A special case is also covered for the `className` attribute, where the rule will also raise a report for the following case below;


```tsx
// Filename: /x-pack/plugins/observability_solution/observability/public/my_component.tsx

import React from 'react';
import { css } from '@emotion/css';
import { EuiText } from '@elastic/eui';

function MyComponent() {
    return (
        <EuiText className={css`color: '#dd4040'`}>You know, for search</EuiText>
    )
}
```
It's worth pointing out that although the examples provided are specific to EUI components, this rule applies to all JSX elements.

### `@elastic/eui/require-aria-label-for-modals`

Ensure that EUI modal components (`EuiModal`, `EuiFlyout`, `EuiFlyoutResizable` ,`EuiConfirmModal`, `EuiPopover`, `EuiWrappingPopover`) have either an `aria-label` or `aria-labelledby` prop for accessibility. This helps screen reader users understand the purpose and content of modal dialogs.

### `@elastic/eui/consistent-is-invalid-props`

Ensure that form control components within `EuiFormRow` components have matching `isInvalid` prop values. This maintains consistent validation state between parent form rows and their child form controls, leading to a more predictable and accessible user experience.

### `@elastic/eui/sr-output-disabled-tooltip`

Ensure `disableScreenReaderOutput` is set when `EuiToolTip` content matches `EuiButtonIcon` "aria-label".

### `@elastic/eui/prefer-eui-icon-tip`

Ensure `EuiIconTip` is used rather than `<EuiToolTip><EuiIcon/></EuiToolTip>`, as it provides better accessibility and improved support for assistive technologies.

### `@elastic/eui/no-unnamed-radio-group`

Ensure that all radio input components (`EuiRadio`, `EuiRadioGroup`) have a `name` attribute. The `name` attribute is required for radio inputs to be grouped correctly, allowing users to select only one option from a set. Without a `name`, radios may not behave as expected and can cause accessibility issues for assistive technologies.

### `@elastic/eui/callout-announce-on-mount`

Ensure that `EuiCallOut` components rendered conditionally have the `announceOnMount` prop for better accessibility. When callouts appear dynamically (e.g., after user interactions, form validation errors, or status changes), screen readers may not announce their content to users. The `announceOnMount` prop ensures these messages are properly announced to users with assistive technologies.

### `@elastic/eui/callout-prefer-props-for-content`

Enforce correct usage of `EuiCallOut` `text` and `actionProps` props and discourage using `children` for content.

`EuiCallOut` accepts dedicated `text` and `actionProps` props introduced to standardize callout content:

- **Text content** (plain text, `<p>`, `<span>`, `<strong>`, etc. or EUI text components like `EuiText`) should be passed via the `text` prop.
- **Action elements** (buttons and non-inline links) should be passed via `actionProps`, which renders standardized primary and secondary action buttons.

The rule warns (rather than errors) to allow incremental migration from the `children` pattern.

#### Examples

```tsx
// ✗ Flagged — text content via children
<EuiCallOut title="Title">
  <p>Callout body text.</p>
</EuiCallOut>

// ✓ Good
<EuiCallOut title="Title" text={<p>Callout body text.</p>} />
```

```tsx
// ✗ Flagged — action button via children
<EuiCallOut title="Title">
  <EuiButton onClick={onClick}>Take action</EuiButton>
</EuiCallOut>

// ✓ Good
<EuiCallOut
  title="Title"
  actionProps={{ primary: { children: 'Take action', onClick: onClick } }}
/>
```

The rule traverses fragments (`<>`, `<React.Fragment>`, `<Fragment>`), layout containers (`EuiFlexGroup`, `EuiFlexGrid`, `EuiFlexItem`, `div`), and conditional/logical expressions. It does not traverse custom component children, since their content cannot be statically analyzed.

#### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `components` | `string[]` | `['EuiCallOut']` | Component names to check. Replaces the default — include `'EuiCallOut'` explicitly if you also want to keep checking it. |

```js
// .eslintrc.js
'@elastic/eui/callout-prefer-props-for-content': ['warn', {
  components: ['EuiCallOut', 'KbnWarningCallout'],
}]
```

### `@elastic/eui/no-unnamed-interactive-element`

Ensure that appropriate aria-attributes are set for `EuiBetaBadge`, `EuiButtonIcon`, `EuiComboBox`, `EuiSelect`, `EuiSelectWithWidth`,`EuiSuperSelect`,`EuiPagination`, `EuiTreeView`, `EuiBreadcrumbs`. Without this rule, screen reader users lose context, keyboard navigation can be confusing.

### `@elastic/eui/tooltip-focusable-anchor`

Ensure `EuiTooltip` components are anchored to elements that can receive keyboard focus, making them accessible to all users. When using non-interactive elements (like `span`or `EuiText`) as tooltip anchors, they must include `tabIndex={0}` to be keyboard-focusable. For better accessibility, prefer using semantic interactive components (like `EuiButton` or `EuiLink`) which are focusable by default.

### `@elastic/eui/accessible-interactive-element`

Ensure interactive EUI components (like e.g. `EuiLink`, `EuiButton`, `EuiRadio`) remain accessible by prohibiting `tabIndex={-1}`, which removes them from keyboard navigation.

### `@elastic/eui/require-table-caption`

Ensure `EuiInMemoryTable`, `EuiBasicTable` have a `tableCaption` property for accessibility.

### `@elastic/eui/badge-accessibility-rules`

Ensure the `EuiBadge` includes appropriate accessibility attributes.

- `iconOnClick` and `onClick` must not reference the same callback. The rule autofixes by removing `iconOnClick`.
- `iconOnClickAriaLabel` is only valid when `iconOnClick` is present. The rule autofixes by removing `iconOnClickAriaLabel`.
- `onClickAriaLabel` is only valid when `onClick` is present. The rule autofixes by removing `onClickAriaLabel`.

### `@elastic/eui/require-href-for-link`

Ensure `EuiLink` components that have an `onClick` handler also include an `href` prop. Without `href`, the component does not render as a true link, which means users cannot Ctrl/Cmd+Click to open in a new tab or use other standard link interactions. The rule bails out when spread attributes are present, since `href` may be provided via the spread.

### `@elastic/eui/icon-accessibility-rules`

Ensure the `EuiIcon` includes appropriate accessibility attributes.
 
- `EuiIcon` has an accessible name via `title`, `aria-label`, or `aria-labelledby`; otherwise mark it decorative with `aria-hidden={true}`
- Do not combine `tabIndex` with `aria-hidden`

### `@elastic/eui/tooltip-button-icon-wrap`

Ensure `EuiButtonIcon` is wrapped with `EuiToolTip` for sighted users.

Browser-native tooltips (the `title` prop) are unstyled, have no delay control, and are not keyboard-accessible. Every icon button should have a visible tooltip so that sighted users who do not rely on screen readers can understand its purpose.

The rule reports two situations:

- **`title` prop is present** - remove it and use `<EuiToolTip content={…}>` instead.
- **No `EuiToolTip` wrapper** - the button icon has no visible tooltip. Wrap it with `<EuiToolTip content={ariaLabel}>`.

Buttons with spread props (`{...props}`) are intentionally skipped when no `title` prop is explicitly present because their final prop set cannot be statically determined.

**Exception**: an `EuiButtonIcon` rendered as the render-prop child of an `EuiCopy` that sets a non-empty `beforeMessage` is not flagged for a missing wrapper. `EuiCopy` wraps its child in an `EuiToolTip` using `beforeMessage` as the content, so adding another `EuiToolTip` would create nested, conflicting tooltips — see `@elastic/eui/no-nested-copy-tooltip`. This exception is conditional: because `EuiToolTip` suppresses itself when its content is empty, an `EuiButtonIcon` inside an `EuiCopy` with a missing or statically empty/falsy `beforeMessage` (e.g. `""`, `{null}`, `{undefined}`, `{false}`) has no visible tooltip and is still reported. A button passed through the `beforeMessage` prop itself (rather than the render-prop child) is also still reported, since it is not the element `EuiCopy`'s tooltip wraps. A `title` prop is always reported in this case, since browser-native tooltips remain discouraged.

#### Examples

```tsx
// ✗ Bad - browser tooltip
<EuiButtonIcon title="Edit item" aria-label="Edit item" iconType="pencil" />

// ✓ Good
<EuiToolTip content="Edit item">
  <EuiButtonIcon aria-label="Edit item" iconType="pencil" />
</EuiToolTip>

// ✓ Good - EuiCopy provides the tooltip via `beforeMessage`, no wrapper needed
<EuiCopy textToCopy="some text" beforeMessage="Copy me">
  {(copy) => <EuiButtonIcon onClick={copy} aria-label="Copy" iconType="copy" />}
</EuiCopy>
```

```tsx
// ✗ Bad - no tooltip for sighted users
<EuiButtonIcon aria-label="Delete" iconType="trash" />

// ✓ Good
<EuiToolTip content="Delete">
  <EuiButtonIcon aria-label="Delete" iconType="trash" />
</EuiToolTip>
```

### `@elastic/eui/tooltip-no-interactive-content`

Disallow interactive elements inside `EuiToolTip` and `EuiIconTip` `content` and `title` props.

Tooltip content is rendered in a portal with `role="tooltip"`. It is shown only on hover or focus of the trigger element and is not itself reachable by keyboard. Placing interactive elements (links, buttons, inputs, etc.) inside tooltip content makes them inaccessible to keyboard and screen-reader users. Use `EuiPopover` for content that requires interaction.

The rule checks both the `content` and `title` props of `EuiToolTip` and `EuiIconTip` for the following elements: `a`, `button`, `input`, `select`, `textarea`, `EuiLink`, `EuiButton`, `EuiButtonEmpty`, `EuiButtonIcon`, and other interactive EUI components.

Variable content (e.g. `content={tooltipContent}`) cannot be statically analyzed and is intentionally skipped.

#### Examples

```tsx
// ✗ Bad - link inside tooltip is not keyboard-reachable
<EuiToolTip content={<EuiLink href="/docs">Learn more</EuiLink>}>
  <EuiButton>Hover me</EuiButton>
</EuiToolTip>

// ✓ Use `EuiPopover` for interactive content
<EuiPopover button={<EuiButton>Click me</EuiButton>} ...>
  <EuiLink href="/docs">Learn more</EuiLink>
</EuiPopover>
```

```tsx
// ✗ Bad - button inside `EuiIconTip` content
<EuiIconTip content={<EuiButton>Click</EuiButton>} type="info" />

// ✓ Use plain text or non-interactive JSX
<EuiIconTip content="Informational text" type="info" />
```

### `@elastic/eui/prefer-tooltip-trigger-focus-test-utility`

Flags `fireEvent.focus()` inside `it`/`test` blocks that also query for a tooltip element (`getByRole('tooltip')`, `queryByRole('tooltip')`, `findByRole('tooltip')` or any selector containing `euiToolTip`). Plain `fireEvent.focus` does not simulate `:focus-visible` in jsdom and will not trigger `EuiToolTip`, so tooltip focus tests will silently pass without actually showing the tooltip.

Use `focusEuiToolTipTrigger` from EUI's RTL test utilities instead, which correctly mocks `:focus-visible` before firing the focus event:

```tsx
import { focusEuiToolTipTrigger } from '@elastic/eui/test/rtl';

it('shows tooltip on focus', async () => {
  const { getByRole } = render(<MyComponent />);
  const cleanup = focusEuiToolTipTrigger(getByRole('button'));
  expect(getByRole('tooltip')).toBeInTheDocument();
  cleanup();
});
```


### `@elastic/eui/no-nested-copy-tooltip`

Disallow wrapping the `EuiCopy` render-prop child in an `EuiToolTip` when the `beforeMessage` prop is set.

`EuiCopy` already wraps its child in an `EuiToolTip` internally and uses `beforeMessage` as that tooltip's content. If the render-prop returns its own `EuiToolTip` as the first child, the result is a nested, conflicting tooltip. Remove the `EuiToolTip` wrapper and move its message into the `beforeMessage` prop so `EuiCopy`'s built-in tooltip is the single source of truth.

This rule reports the pattern but does not autofix it, because the tooltip's `content` and the existing `beforeMessage` value cannot always be merged safely (e.g. when either is a variable or JSX). Apply the fix manually.

#### Examples

```tsx
// ✗ Bad - nested tooltips, the child EuiToolTip conflicts with `beforeMessage`
<EuiCopy textToCopy="some text" beforeMessage="Click to copy">
  {(copy) => (
    <EuiToolTip content="Copy me">
      <EuiButton onClick={copy}>Copy</EuiButton>
    </EuiToolTip>
  )}
</EuiCopy>

// ✓ Good - drop the EuiToolTip wrapper and let `beforeMessage` drive the tooltip
<EuiCopy textToCopy="some text" beforeMessage="Copy me">
  {(copy) => <EuiButton onClick={copy}>Copy</EuiButton>}
</EuiCopy>
```

When the render-prop child is not an `EuiToolTip`, `beforeMessage` simply configures `EuiCopy`'s own tooltip and the pattern is left untouched.

### `@elastic/eui/button-group-no-invalid-children`

Enforce that `EuiButtonGroup` children (when using the Children API) are valid button components.

Valid direct children depend on the variant:
- `variant="default"` (or no variant): `EuiButton`, `EuiButtonEmpty`, and `EuiButtonIcon`
- `variant="segmented"`: `EuiButton` and `EuiButtonIcon` only (`EuiButtonEmpty` is not allowed)
- `variant="selection"`: `EuiButton` and `EuiButtonIcon` only (`EuiButtonEmpty` is not allowed)

In addition, these wrapper components are allowed for all variants: `EuiPopover`, `EuiToolTip`, and `EuiCopy`.

For `variant="segmented"` and `variant="selection"`, all children must also use the **same button type** — either all `EuiButton` or all `EuiButtonIcon`. Mixing both types is reported as an error, including when buttons appear inside `EuiToolTip`, as an `EuiPopover` trigger, or in an `EuiCopy` render prop.

#### Examples

```tsx
// ✗ Bad - non-button elements
<EuiButtonGroup legend="Actions">
  <div>Not a button</div>
  <EuiFlexGroup>...</EuiFlexGroup>
</EuiButtonGroup>

// ✗ Bad - variant="segmented" with EuiButtonEmpty (not allowed)
<EuiButtonGroup legend="Actions" variant="segmented">
  <EuiButton>Save</EuiButton>
  <EuiButtonEmpty color="text">Cancel</EuiButtonEmpty>
</EuiButtonGroup>

// ✗ Bad - variant="segmented" mixing EuiButton and EuiButtonIcon
<EuiButtonGroup legend="Actions" variant="segmented">
  <EuiButton>Save</EuiButton>
  <EuiButtonIcon iconType="trash" aria-label="Delete" />
</EuiButtonGroup>

// ✗ Bad - variant="selection" with EuiButtonEmpty (not allowed)
<EuiButtonGroup legend="Format" variant="selection">
  <EuiButtonEmpty color="text">Bold</EuiButtonEmpty>
</EuiButtonGroup>

// ✗ Bad - variant="selection" mixing EuiButton and EuiButtonIcon
<EuiButtonGroup legend="Format" variant="selection">
  <EuiButton id="bold">Bold</EuiButton>
  <EuiButtonIcon id="italic" iconType="italic" aria-label="Italic" />
</EuiButtonGroup>

// ✓ Good - direct buttons
<EuiButtonGroup legend="Actions">
  <EuiButton>Save</EuiButton>
  <EuiButtonEmpty color="text">Cancel</EuiButtonEmpty>
</EuiButtonGroup>

// ✓ Good - icon button with tooltip
<EuiButtonGroup legend="Actions">
  <EuiButton>Save</EuiButton>
  <EuiToolTip content="Delete">
    <EuiButtonIcon iconType="trash" aria-label="Delete" />
  </EuiToolTip>
</EuiButtonGroup>

// ✓ Good - EuiCopy with render prop (expression or block body)
<EuiButtonGroup legend="Actions">
  <EuiCopy textToCopy="text">
    {(copy) => <EuiButton onClick={copy}>Copy</EuiButton>}
  </EuiCopy>
</EuiButtonGroup>

// ✓ Good - .map() with expression or block body
<EuiButtonGroup legend="Actions">
  {buttons.map((b) => <EuiButton key={b.id} onClick={b.onClick}>{b.label}</EuiButton>)}
</EuiButtonGroup>

// ✓ Good - EuiPopover with a button trigger
<EuiButtonGroup legend="Actions">
  <EuiPopover
    button={<EuiButton onClick={togglePopover}>More</EuiButton>}
    isOpen={isOpen}
    closePopover={closePopover}
  >
    Panel content
  </EuiPopover>
</EuiButtonGroup>

// ✓ Good - EuiPopover with an EuiToolTip-wrapped icon trigger
<EuiButtonGroup legend="Actions">
  <EuiPopover
    button={
      <EuiToolTip content="More options">
        <EuiButtonIcon iconType="boxesVertical" aria-label="More options" />
      </EuiToolTip>
    }
    isOpen={isOpen}
    closePopover={closePopover}
  >
    Panel content
  </EuiPopover>
</EuiButtonGroup>

// ✓ Good - variant="segmented" with all EuiButton
<EuiButtonGroup legend="Actions" variant="segmented">
  <EuiButton>Save</EuiButton>
  <EuiButton color="danger">Delete</EuiButton>
</EuiButtonGroup>

// ✓ Good - variant="segmented" with all EuiButtonIcon
<EuiButtonGroup legend="Actions" variant="segmented">
  <EuiButtonIcon iconType="pencil" aria-label="Edit" />
  <EuiButtonIcon iconType="trash" aria-label="Delete" />
</EuiButtonGroup>

// ✓ Good - variant="selection" with all EuiButton
<EuiButtonGroup legend="Format" variant="selection">
  <EuiButton id="bold">Bold</EuiButton>
  <EuiButton id="italic">Italic</EuiButton>
</EuiButtonGroup>

// ✓ Good - variant="selection" with all EuiButtonIcon
<EuiButtonGroup legend="Format" variant="selection">
  <EuiButtonIcon id="bold" iconType="bold" aria-label="Bold" />
  <EuiButtonIcon id="italic" iconType="italic" aria-label="Italic" />
</EuiButtonGroup>
```

#### Custom button wrapper components

If a project-specific button component (e.g. `<SaveButton />`) is used as a child and the rule cannot resolve it statically, it reports `invalidUnresolvableChild` which suggests suppressing the rule inline with a comment:

```tsx
// eslint-disable-next-line @elastic/eui/button-group-no-invalid-children -- SaveButton returns EuiButton
<SaveButton />
```

### `@elastic/eui/button-group-selection-require-id`

Enforce that every `EuiButton` and `EuiButtonIcon` child of an `EuiButtonGroup` with `variant="selection"` has an `id` prop. The selection variant uses the `id` of each button to track which buttons are selected, so a missing `id` will cause incorrect or broken selection state at runtime.

The rule only fires when `variant="selection"` is set as a static string. Dynamic variants (`variant={myVar}`) are skipped conservatively. It traverses the same nesting depth as `button-group-no-invalid-children`: fragments, conditionals, variable resolution, `.map()`, and the three supported wrappers (`EuiToolTip`, `EuiPopover` trigger, `EuiCopy` render prop). Children with spread props (`{...props}`) are skipped — the `id` may be provided via the spread.

#### Examples

```tsx
// ✗ Bad - missing id on direct child
<EuiButtonGroup legend="Format" variant="selection">
  <EuiButton>Bold</EuiButton>
</EuiButtonGroup>

// ✗ Bad - missing id on button inside EuiToolTip
<EuiButtonGroup legend="Format" variant="selection">
  <EuiToolTip content="Italic">
    <EuiButton>Italic</EuiButton>
  </EuiToolTip>
</EuiButtonGroup>

// ✗ Bad - missing id on EuiPopover trigger
<EuiButtonGroup legend="Format" variant="selection">
  <EuiPopover button={<EuiButton>More</EuiButton>} isOpen={false} closePopover={() => {}}>
    Panel content
  </EuiPopover>
</EuiButtonGroup>

// ✓ Good - all children have id
<EuiButtonGroup legend="Format" variant="selection">
  <EuiButton id="bold">Bold</EuiButton>
  <EuiToolTip content="Italic">
    <EuiButton id="italic">Italic</EuiButton>
  </EuiToolTip>
  <EuiPopover button={<EuiButton id="more">More</EuiButton>} isOpen={false} closePopover={() => {}}>
    Panel content
  </EuiPopover>
</EuiButtonGroup>

// ✓ Good - spread props are skipped (id may come from the spread)
<EuiButtonGroup legend="Format" variant="selection">
  <EuiButton {...buttonProps} />
</EuiButtonGroup>
```

### `@elastic/eui/no-nested-interactive-element`

Disallow interactive elements nested inside other interactive elements.

Nesting a control inside another control produces invalid HTML (`<button>` inside `<button>`, `<a>` inside `<a>`) and leaves the inner control unreachable or ambiguous for keyboard and screen-reader users.

The rule checks three groups of outer elements:

- **Native leaf controls** — `button` and `a` with `href`.
- **Leaf controls** — components that render their content inside a single focusable element: `EuiButton`, `EuiButtonEmpty`, `EuiButtonIcon`, `EuiContextMenuItem`, `EuiFacetButton`, `EuiFilterButton`, `EuiHeaderLink`, `EuiHeaderSectionItemButton`, `EuiKeyPadMenuItem`, `EuiLink`, `EuiListGroupItem`, `EuiStepHorizontal`, and `EuiTab`. Some of these only render a control when given the right props — `EuiListGroupItem` is an `<li>` without `onClick`/`href`, `EuiContextMenuItem` a `<div>` without `onClick`/`href`/`toolTipContent` — and are checked accordingly. Composite components whose purpose is to host controls (`EuiBasicTable`, `EuiSelectable`, `EuiSideNav`, `EuiButtonGroup`, …) are intentionally not checked.
- **Clickable `EuiCard`** — a card with `onClick` or `href` forwards clicks anywhere in the card to its title link, so a control in `title`, `description`, `footer`, `image`, or the card's children fires both its own action and the card's. Statically disabled cards (`isDisabled`) attach no handler and are skipped, as are `selectable` cards: pairing the select button with a footer action is a pattern EUI itself ships.

Beyond children, the rule also checks props whose value renders inside the focusable element: `label` and `icon` on `EuiListGroupItem`, `label` on `EuiKeyPadMenuItem`, `title` on `EuiStepHorizontal`, `prepend`/`append` on `EuiTab`, `icon` on `EuiFacetButton` and `EuiContextMenuItem`, and `notification` on `EuiHeaderSectionItemButton`. Props that render a **sibling** control (`EuiListGroupItem`'s `extraAction`) or render into a portal (`EuiContextMenuItem`'s `toolTipContent`) are not reported.

What counts as nested content:

- Non-interactive wrappers (`EuiFlexGroup`, `EuiText`, `EuiToolTip`, …) are traversed, so a control behind them is still found.
- Controls referenced through a local variable or a local arrow-function component are resolved and checked.
- Conditionally-interactive elements only count as interactive content when the relevant prop is present:
  - `EuiBadge`: `onClick`, `href`, or `iconOnClick`
  - `EuiBetaBadge`: `onClick`, `href`, or `tooltipContent`
  - `EuiCard`: `onClick`, `href`, or `selectable`
  - `EuiContextMenuItem`: `onClick`, `href`, or `toolTipContent`
  - `EuiListGroupItem`: `onClick` or `href` (`extraAction` is checked separately as a sibling `EuiButtonIcon`)
  - Native `<a>` and `EuiHeaderLogo`: `href` (including `href=""`)
- Note the exact prop casing: `EuiBetaBadge` uses `tooltipContent`, while `EuiContextMenuItem` uses `toolTipContent`.
- Dynamic content (e.g. `{renderLabel()}`) cannot be statically analyzed and is skipped.

#### Examples

```tsx
// ✗ Bad - link inside a button
<EuiButton onClick={onClick}>
  Read the <EuiLink href="/docs">docs</EuiLink>
</EuiButton>

// ✓ Render the controls as siblings
<EuiFlexGroup>
  <EuiButton onClick={onClick}>Save</EuiButton>
  <EuiLink href="/docs">Read the docs</EuiLink>
</EuiFlexGroup>
```

```tsx
// ✗ Bad - the footer button also triggers the card's `onClick`
<EuiCard
  title="Dashboard"
  description="View metrics"
  onClick={onClick}
  footer={<EuiButton>Open</EuiButton>}
/>

// ✓ One action per card - either a clickable card…
<EuiCard title="Dashboard" description="View metrics" onClick={onClick} />

// ✓ …or a footer action
<EuiCard
  title="Dashboard"
  description="View metrics"
  footer={<EuiButton>Open</EuiButton>}
/>
```

## Testing

### Running unit tests

Run unit tests using the following command:

```bash
yarn test
```

Unit tests are written using `RuleTester` from `@typescript-eslint/rule-tester`.

### Against an existing package

To test the local changes to the plugin, you must:

1. Install `yalc` globally if you haven't already: `npm install -g yalc`.
2. Open a terminal and navigate to this folder: `cd packages/eslint-plugin`
3. Build the package: `yarn build`
4. Run `yalc publish` in the plugin's directory to publish it locally.
5. In your project's directory, run `yalc add @elastic/eslint-plugin-eui` to link the locally published package.
6. Install dependencies using your package manager.
7. After making further changes to the plugin, repeat the steps from 3.

## Publishing

Refer to the [wiki](../../wiki/eui-team-processes/releasing-versions.md) for instructions on how to release this package.
