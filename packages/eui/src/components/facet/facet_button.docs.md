---
title: Facet button
description: 'A filter option in a facet list, with an optional icon and quantity.'
docs_path: facet-button
---

# Facet button

`EuiFacetButton` is a filter option. Use it in a list that you filter by one or more search parameters.

<!-- eui-story id="navigation-euifacetbutton--playground" label="EuiFacetButton" height="60" controls="isDisabled,isLoading,isSelected" -->

## Usage

Use `EuiFacetButton` when a list with several search parameters can be filtered by those parameters. Wrap several buttons in [EuiFacetGroup](/docs/components/facet-group/) to lay them out.

### Quantity

Pass `quantity` to show a count next to the label.

### Icon

Pass `icon` to show a color or label indicator, or an avatar. It accepts any node, but `EuiIcon` or `EuiAvatar` is preferred.

<!-- eui-story id="navigation-euifacetbutton--with-icon" label="EuiFacetButton with an icon" height="60" -->

### Selection

Set `isSelected` to indicate the current selection.

### Disabled state

Set `isDisabled` to block the button.

### Loading state

Set `isLoading` to replace the `quantity` indicator with a loading spinner. The button is disabled while it loads.

## Guidelines

### Selection mode

It is up to you whether each group allows a single selection or several. Decide it for each group.

### Consistent display

Each facet group should display its buttons in a similar way. See [Facet group](/docs/components/facet-group/#icons).

## API

<!-- eui-api definitions="EuiFacetButton:facet/facet_button" -->

## Related guidance

- [Facet group](/docs/components/facet-group/)
