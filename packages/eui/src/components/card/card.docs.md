---
title: Card
description: 'A content card with a title, description and icon or image. Can be clickable, selectable or hold custom children.'
docs_path: card
---

# Card

`EuiCard` is a content card built on `EuiPanel`. It shows a `title`, a `description` and an `icon` or `image`, and can be clickable, selectable or hold custom children.

<!-- eui-story id="display-euicard--documentation" label="EuiCard" height="176" controls="hasBorder,paddingSize" -->

## Types

A card is static, clickable or selectable. Without `onClick`, `href` or `selectable`, it only displays content.

Use `onClick` or `href` to make the whole card clickable. Use `selectable` for a card that selects without navigating. It extends `EuiButtonEmpty` and takes `selectable.isSelected` for the selected style.

<!-- eui-story id="display-euicard--documentation-selectable" label="EuiCard selectable" height="272" width="768" -->

## Usage

### Title and heading level

The title renders as a `span` by default. Set `titleElement` to add heading hierarchy to the page. The visual size stays the same.

### Images

Use `image` instead of, or with, `icon`. It expands to the card edges.

:::{tip}
Keep image proportions the same in a row. If `image` is an element with only inline content or no `img`, give it `width: 100%`.
:::

<!-- eui-story id="display-euicard--documentation-images" label="EuiCard with images" height="311" width="768" -->

### Footer and children

`footer` holds extra content and aligns to the bottom of the card.

`children` adds to the `description` or replaces it. A card needs a `description`, `children` or both.

### Beta features

Use `betaBadgeProps` for features that are not GA. Disabled cards keep a clickable badge when they have an `href`.

### Surface and spacing

Set `display="plain"` for no border or shadow. This avoids nested panels. `display` also accepts other `EuiPanel` colors, such as `transparent`.

For non-interactive cards, tune spacing with `paddingSize`.

## Guidelines

### Description

Keep the description to one or two sentences.

### Interactive content

Don't add `onClick` to the card if its children are interactive. Don't add `onClick` to an `EuiButton` in the `footer` either. Click the card instead.

:::{accessibility}
When using footers to display generic "Go" buttons, you must provide an `aria-label` to the button itself that refers back to the title of the card.
:::

:::{tip}
When providing an extra link to more details or such, stop event propagation so it doesn't also select the card.
:::

## API

<!-- eui-api definitions="EuiCard:card/card" -->

## Related guidance

- [Checkable card](/docs/components/checkable-card/)
- [Panel](/docs/components/panel/)
- [Beta badge](/docs/components/beta-badge/)
