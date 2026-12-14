---
title: Facet button
description: 'A filter option in a facet list, with an optional icon and quantity.'
docs_path: facet-button
---

# Facet button

`EuiFacetButton` is a filter option. Use it in a list that you filter by one or more search parameters.

<!-- eui-story id="navigation-euifacetbutton--documentation" label="EuiFacetButton" height="60" controls="isDisabled,isLoading,isSelected" -->

## Usage

### Counts and icons

Pass `quantity` to show a count next to the label. Pass `icon` for a color or label indicator, or an avatar. Any node works, but `EuiIcon` or `EuiAvatar` is preferred.

### Selection

Set `isSelected` to show the current selection.

### Disabled and loading states

Set `isDisabled` to block the button. Set `isLoading` to replace the quantity with a loading spinner. The button is disabled while loading.

## Guidelines

### Selection mode

Decide whether each group allows one or many selections.

## API

<!-- eui-api definitions="EuiFacetButton:facet/facet_button" -->

## Related guidance

- [Facet group](/docs/components/facet-group/)
