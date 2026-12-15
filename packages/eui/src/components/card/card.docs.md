---
title: Card
description: 'A content card with a title, description and icon or image. Can be clickable, selectable or hold custom children.'
docs_path: card
---

# Card

`EuiCard` is a content card built on `EuiPanel`. It shows a `title`, a `description` and an `icon` or `image`, and can be clickable, selectable or hold custom children.

<!-- eui-story id="display-euicard--basic" label="EuiCard" height="176" controls="hasBorder,paddingSize" -->

## Types

At its core an `EuiCard` contains a `title`, a `description` and an `icon`. A card is static, clickable or selectable. Without `onClick`, `href` or `selectable`, it only displays content.

### Clickable

Give the card an `onClick` handler or an `href` to make the whole card clickable. Use `isDisabled` to disable it.

<!-- eui-story id="display-euicard--clickable" label="EuiCard clickable" height="176" controls="isDisabled" -->

### Selectable

When you have a list of cards that can be selected but do not navigate anywhere, add the `selectable` prop. It is an object that extends `EuiButtonEmpty`. It adds the button to the card, and `selectable.isSelected` alters the styles of the card and the button to look selected. Selectable cards always display as a default panel, so `display` has no effect.

<!-- eui-story id="display-euicard--selectable" label="EuiCard selectable" height="272" width="768" -->

:::{tip}
When providing an extra link to more details or such, stop event propagation so it doesn't also select the card.
:::

### Checkable

To select with a radio or a checkbox, use [checkable card](/docs/components/checkable-card/) instead.

## Usage

`EuiCard` is built on `EuiPanel`. Read the [guidelines for properly nesting panels](/docs/components/panel/) before placing cards inside other panels.

### Title and heading level

For accessibility and heading hierarchy, the title element is a `span` by default. Set `titleElement` to change it without altering the visual size.

### Images

Images can be added in place of, or in conjunction with, icons. Pass a URL into `image` and it expands to the edges of the card.

:::{tip}
Make sure that all images have the same proportions when used in a single row.

When you pass an element to `image` that consists solely of inline elements or does not contain an `img` element, each element needs a style of `width: 100%`.
:::

<!-- eui-story id="display-euicard--with-images" label="EuiCard with images" height="311" width="768" -->

### Footer

Footers can contain any number of elements and always align to the bottom of the card. If you supply a footer that contains an `EuiButton`, you must not also give the card an `onClick`.

<!-- eui-story id="display-euicard--with-footer" label="EuiCard with footer" height="224" -->

:::{accessibility} Accessibility requirement
When using footers to display generic "Go" buttons, you must provide an `aria-label` to the button itself that refers back to the title of the card.
:::

### Beta badge

If the card links to or references a module that is not GA (beta, lab and so on), add `betaBadgeProps.label` and `betaBadgeProps.tooltipContent`. The card creates and positions an `EuiBetaBadge`. To change the title of the tooltip, set `betaBadgeProps.title`. Change the badge color with `betaBadgeProps.color`.

Disabled cards can have an active badge when `betaBadgeProps` has an `href` or `onClick`. The badge stays hollow, while a badge without either turns subdued with the card.

<!-- eui-story id="display-euicard--with-beta-badge" label="EuiCard with beta badge" height="184" -->

### Custom children

When you need more than paragraph text for the `description`, supplement it with anything you need as `children`. You can also replace the description with custom children, but a card needs at least one of the two.

Wrap lists in `EuiText size="s"` to match the description text.

<!-- eui-story id="display-euicard--with-children" label="EuiCard with children" height="200" width="768" -->

### Plain and other colors

For a card with no border or shadow, set `display="plain"`. This is a good option to avoid nested panels. Adding an interaction to the card provides the clickable styling on hover. `display` also accepts all other `EuiPanel` colors, such as `transparent`. Use `hasBorder` for a border instead of a shadow.

For non-interactive cards, reduce or eliminate the padding as needed to suit your layout with `paddingSize`.

<!-- eui-story id="display-euicard--display-variants" label="EuiCard display" height="352" width="768" -->

### Horizontal layout

Set `layout="horizontal"` to place the icon to the left of the content. A horizontal card cannot be used with `image`, `footer` or `textAlign`.

<!-- eui-story id="display-euicard--horizontal" label="EuiCard horizontal" height="116" -->

## Guidelines

### Description

Keep the description to one or two sentences.

### Interactive content

Don't add `onClick` to the card if its `children` or `footer` hold interactive elements, such as an `EuiButton`. Put the handler on the element itself.

## API

<!-- eui-api definitions="EuiCard:card/card" -->

## Related guidance

- [Checkable card](/docs/components/checkable-card/)
- [Panel](/docs/components/panel/)
- [Beta badge](/docs/components/beta-badge/)
