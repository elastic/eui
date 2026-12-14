---
title: Filter group
description: 'A container that groups filter buttons so they look right next to form fields.'
docs_path: filter-group
---

# Filter group

`EuiFilterGroup` wraps `EuiFilterButton` components in one container. It looks right next to form fields like search.

<!-- eui-story id="forms-euifiltergroup--documentation" label="EuiFilterGroup" height="68" controls="display,fullWidth,showDividers" -->

## Usage

### Filter buttons

Add [EuiFilterButton](/docs/components/filter-button/) components to the group. See that page for the active state, number of filters, toggles, grouping and a long list of filters in a popover.

### Highlighted display

Use `display="highlighted"` only when several filter groups are used together and one group must stand out from the others.

### Dividers

To hide the dividers between buttons, set `showDividers={false}`.

### Layout

By default the group is auto-width, based on its contents. To fill the width of its parent, set `fullWidth`. This also makes each button grow. To stop a button from growing, set `grow={false}` on it.

## API

<!-- eui-api definitions="EuiFilterGroup:filter_group/filter_group" -->

## Related guidance

- [Filter button](/docs/components/filter-button/)
