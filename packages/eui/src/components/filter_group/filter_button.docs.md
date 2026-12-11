---
title: Filter button
description: 'A button for a single filter, with optional counts and an active state.'
docs_path: filter-button
---

# Filter button

`EuiFilterButton` is a button for one filter. Place it in an `EuiFilterGroup` so it sits well next to form fields like search.

<!-- eui-story id="forms-euifilterbutton--documentation" label="EuiFilterButton" height="68" -->

## Usage

- Set `hasActiveFilters` when the filter is active.
- Use `isToggle` to render a toggle button instead of a regular button.
- Use `withNext` to remove the border between this button and the next one. This groups similar or opposite filters.
- Use `numFilters` for the total number of filters and `numActiveFilters` for the active ones.
- `numActiveFilters` takes an integer. Pass a percentage string only when the UX needs it.
- For a long list of filters, wrap the button in an `EuiPopover` and show a searchable `EuiSelectable`.
- In a full-width `EuiFilterGroup`, buttons grow. Set `grow={false}` to stop that.

## API

<!-- eui-api definitions="EuiFilterButton:filter_group/filter_button" -->

## Related guidance

- [Filter group](/docs/components/filter-group/)
- [Popover](/docs/components/popover/)
- [Selectable](/docs/components/selectable/)
