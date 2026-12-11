---
title: Card
description: 'A content card with a title, description and icon or image. Can be clickable, selectable or hold custom children.'
docs_path: card
---

# Card

`EuiCard` is a content-oriented component built on `EuiPanel`. At its core it has a `title`, a `description` and an `icon`.

<!-- eui-story id="display-euicard--documentation" label="EuiCard" height="176" -->

## Usage

- Make the whole card clickable with `onClick` or `href`.
- The title renders as a `span` by default. Change it with `titleElement` for heading hierarchy. The visual size stays the same.
- Use `image` instead of, or with, `icon`. It expands to the card edges. Keep image proportions the same in a row.
- If `image` is an element with only inline content or no `img`, give it `width: 100%`.
- Use `footer` for extra content. It aligns to the bottom of the card.
- Use `selectable` for cards that select but don't navigate. It extends `EuiButtonEmpty`. Set `selectable.isSelected` for the selected style.
- Use `betaBadgeProps` with `label` and `tooltipContent` for features that are not GA. Disabled cards keep a clickable badge when it has an `href`.
- Use `children` to add to the `description` or replace it. A card needs at least one of them.
- Use `display="plain"` for no border or shadow, which avoids nested panels. `display` accepts other `EuiPanel` colors, such as `transparent`.
- For non-interactive cards, tune spacing with `paddingSize`.

## Guidelines

- Keep the description to one or two sentences.
- Don't add `onClick` to the card if its children are interactive.
- Don't add `onClick` to an `EuiButton` in the `footer`. Click the card instead.
- A generic "Go" button in the `footer` needs an `aria-label` that refers to the card title.
- In a `selectable` card, stop event propagation on extra links so they don't select the card.

## API

<!-- eui-api definitions="EuiCard:card/card" -->

## Related guidance

- [Checkable card](/docs/components/checkable-card/)
- [Panel](/docs/components/panel/)
- [Beta badge](/docs/components/beta-badge/)
