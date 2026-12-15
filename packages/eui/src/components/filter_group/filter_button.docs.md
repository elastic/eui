---
title: Filter button
description: 'A button for a single filter, with optional counts and an active state.'
docs_path: filter-button
---

# Filter button

`EuiFilterButton` is a button for one filter. Place it in an `EuiFilterGroup` so it sits well next to form fields like search.

<!-- eui-story id="forms-euifilterbutton--basic" label="EuiFilterButton" height="68" controls="hasActiveFilters,isSelected,isToggle" -->

## Usage

### Active filters

Set `hasActiveFilters` to `true` when the filter is active, to visually indicate it.

### Indicating number of filters

Use `numFilters` for the total number of filters available. It shows a subdued notification badge. Use `numActiveFilters` for the number of currently active filters. It shows a bright notification badge. Pass `hasActiveFilters` to visually indicate that there are active filters.

`numActiveFilters` takes an integer. In special cases, pass a percentage as a string if the UX justifies it.

<!-- eui-story id="forms-euifilterbutton--filter-counts" label="EuiFilterButton counts" height="68" controls="hasActiveFilters,numActiveFilters,numFilters" -->

### Toggle buttons

Use `isToggle` to change the visual and functional type of the rendered button from a regular button to a toggle button. Set `isSelected` to show the selected state.

Without `isToggle`, `isSelected` marks a trigger button, such as a chevron that opens a popover, as expanded.

### Grouping

Add `withNext` to remove the border between this button and the next one. This visually groups similar or opposite style filters.

<!-- eui-story id="forms-euifilterbutton--grouped" label="EuiFilterButton withNext" height="68" -->

### Multi-select

For a long list of grouped filters, wrap the button in an `EuiPopover` and pass the items to a searchable `EuiSelectable`.

<!-- eui-story id="forms-euifilterbutton--long-list" label="EuiFilterButton long list" height="320" -->

### Layout

In a full-width `EuiFilterGroup`, each button grows to fill the space. Set `grow={false}` if you do not want a button to grow.

<!-- eui-story id="forms-euifilterbutton--not-growing" label="EuiFilterButton grow" height="68" width="768" controls="grow" -->

## API

<!-- eui-api definitions="EuiFilterButton:filter_group/filter_button" -->

## Related guidance

- [Filter group](/docs/components/filter-group/)
- [Popover](/docs/components/popover/)
- [Selectable](/docs/components/selectable/)
