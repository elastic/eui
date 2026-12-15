---
title: Facet group
description: 'Lays out a set of facet buttons in a column or in one row.'
docs_path: facet-group
---

# Facet group

`EuiFacetGroup` lays out multiple `EuiFacetButton` components.

<!-- eui-story id="navigation-euifacetgroup--basic" label="EuiFacetGroup" height="140" controls="gutterSize,layout" -->

## Usage

Use `EuiFacetGroup` as the wrapper that lays out several [EuiFacetButton](/docs/components/facet-button/) components correctly.

### Facet layout

`layout` is `vertical` (default) or `horizontal`. Contain a vertical group in a narrow container or give it a `max-width`.

### Spacing

Use `gutterSize` to change the space between buttons. A horizontal layout always adds more distance horizontally between buttons, so a horizontal group with a large `gutterSize` is widely spaced.

## Guidelines

### Icons

Each facet group should display similarly. Use the same kind of icon for every facet in a group, or no icons at all. For example, all avatars or all color dots.

<!-- eui-story id="navigation-euifacetgroup--with-icons" label="EuiFacetGroup with icons" height="140" -->

### Selection mode

It is up to you whether each group allows a single selection or several.

## API

<!-- eui-api definitions="EuiFacetGroup:facet/facet_group" -->

## Related guidance

- [Facet button](/docs/components/facet-button/)
