---
title: Filter button
description: 'A button for a single filter, with optional counts and an active state.'
docs_path: filter-button
---

# Filter button

`EuiFilterButton` is a button for one filter. Place it in an `EuiFilterGroup` so it sits well next to form fields like search.

<!-- eui-story id="forms-euifilterbutton--documentation" label="EuiFilterButton" height="68" controls="hasActiveFilters,isSelected,isToggle" -->

## Usage

### Active state

Set `hasActiveFilters` when the filter is active. Use `numFilters` for the total number of filters and `numActiveFilters` for the active ones. `numActiveFilters` takes an integer. Pass a percentage string only when the UX needs it.

### Toggles and popover triggers

Use `isToggle` to render a toggle button instead of a regular button. Set `isSelected` to show the selected state.

Without `isToggle`, `isSelected` marks a trigger button, such as a chevron that opens a popover, as expanded.

### Grouping

Use `withNext` to remove the border between this button and the next one. This groups similar or opposite filters.

### Long lists

For a long list of filters, wrap the button in an `EuiPopover` and show a searchable `EuiSelectable`. The example below does this.

<!-- eui-story id="forms-euifilterbutton--documentation-long-list" label="EuiFilterButton long list" height="320" -->

### Sizing

In a full-width `EuiFilterGroup`, buttons grow. Set `grow={false}` to stop that.

## API

<!-- eui-api definitions="EuiFilterButton:filter_group/filter_button" -->

## Related guidance

- [Filter group](/docs/components/filter-group/)
- [Popover](/docs/components/popover/)
- [Selectable](/docs/components/selectable/)
