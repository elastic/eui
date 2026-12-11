---
title: Selectable
description: 'A list of options with optional search, for single or multiple selection.'
docs_path: selectable
---

# Selectable

`EuiSelectable` is a selectable list, with or without search. It keeps this pattern consistent across implementations. It is the same concept used in `EuiComboBox` and `EuiFilterGroup`.

<!-- eui-story id="forms-euiselectable--documentation" label="EuiSelectable" height="156" -->

## Usage

- Pass `options` and an `onChange` handler that receives the updated options. `children` is a function that returns the `list` and `search` nodes.
- Selection is stored in `option.checked`: `undefined`, `'on'`, `'off'` or `'mixed'`. `'on'` is the default for selected options.
- Add `searchable` to show a search field. Pass `searchProps` to configure it. Search matches `option.label`, or `option.searchableLabel` if set.
- Use `singleSelection` for one option. `true` allows 0 or 1 selected, `"always"` requires 1.
- Use `allowExclusions` to cycle options through on, off and unselected.
- `checked: 'mixed'` shows an indeterminate state. Only your app can set it. Users can't cycle back to it.
- Pass `loadingMessage`, `emptyMessage`, `errorMessage` or `noMatchesMessage` to change the built-in messages. To replace the whole list, wrap your message in `EuiSelectableMessage`.
- Set `option.isGroupLabel` to render an option as a group header.
- Use `option.prepend` and `option.append` to add nodes around the label. They are not searchable.
- Use `option.toolTipContent` and `option.toolTipProps` for tooltips. On a disabled option, also set `hasAriaDisabled: true` so it stays focusable.
- Use `optionMatcher` for custom search matching. It must return `true` for options to show.

## Guidelines

- Don't use it for primary navigation. It can build navigational popover menus, such as the spaces menu in the header.
- It fills 100% of its container width. Inside `EuiPopover`, set a width or min/max width on the list's container.
- Height is capped at 7.5 items. Pass `height="full"` to fill the container.
- The wrapper uses `display: flex` in a column. This lets the list stretch to its container.
- Long text truncates by default (`listProps.textWrap="truncate"`). Configure with `listProps.truncationProps`, globally or per option.
- With virtualization on, every row must have the same height. Set `listProps.rowHeight` (default 32px) if custom content is taller.
- Turn virtualization off with `listProps.isVirtualized={false}` to let rows fit content, or to render all options in tests. Avoid it for many options.
- Hide the selection icons with `listProps.showIcons={false}` when selecting navigates away.
- Use `renderOption` for custom option content. Custom data goes in `option.data`.

## API

<!-- eui-api definitions="EuiSelectable:selectable/selectable,EuiSelectableMessage:selectable/selectable_message/selectable_message" -->

## Related guidance

- [Combo box](/docs/components/combo-box/)
- [Filter group](/docs/components/filter-group/)
- [Popover](/docs/components/popover/)
