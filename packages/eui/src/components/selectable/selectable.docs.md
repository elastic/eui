---
title: Selectable
description: 'A list of options with optional search, for single or multiple selection.'
docs_path: selectable
---

# Selectable

`EuiSelectable` is a list of options, with or without search. It is the same concept used in `EuiComboBox` and `EuiFilterGroup`.

<!-- eui-story id="forms-euiselectable--documentation" label="EuiSelectable" height="156" controls="isInvalid,isLoading" -->

## Types

`EuiSelectable` is the base list. Use [combo box](/docs/components/combo-box/) when the list sits behind a text input. Use [selectable template sitewide](/docs/components/selectable-template-sitewide/) for a global search popover.

## Usage

### Options and selection

Pass `options` and an `onChange` handler that receives the updated options. Use `children` as a function that returns the `list` and `search` nodes.

Selection is stored in `option.checked`. Selected options use `'on'`. The other values are `'off'`, `undefined` and `'mixed'`. Only your app can set `'mixed'`, which shows an indeterminate state. Users can't cycle back to it.

:::{tip} Selected options are based on the checked = on property
`'on'` is the default for selected options when `allowExclusions` is `false`.
:::

Use `singleSelection` for one option. `true` allows zero or one selected option. `"always"` requires one.

Use `allowExclusions` to cycle options through on, off and unselected.

### Search

Add `searchable` to show a search field. Pass `searchProps` to configure it.

:::{tip} Search is a string match
The search is performed as a string match against `option.label`, unless a separate `option.searchableLabel` is provided.
:::

Use `optionMatcher` for custom matching. It must return `true` for options to show.

### Messages

Pass `loadingMessage`, `emptyMessage`, `errorMessage` or `noMatchesMessage` to change the built-in messages. To replace the whole list, wrap your message in `EuiSelectableMessage`.

### Option content

Set `option.isGroupLabel` to render an option as a group header. Use `option.prepend` and `option.append` for nodes around the label. They are not searchable.

Use `renderOption` for custom option content. Put custom data in `option.data`. The example below shows a badge with the country code from `option.data`.

<!-- eui-story id="forms-euiselectable--documentation-custom-content" label="EuiSelectable custom content" height="156" -->

### Tooltips

Use `option.toolTipContent` and `option.toolTipProps` for tooltips. On a disabled option, also set `hasAriaDisabled: true` so it stays focusable.

## Guidelines

:::{warning} It's not intended for primary navigation
**EuiSelectable** is not intended for [primary navigation](/docs/components/list-group/). It can build navigational popover menus, such as the spaces menu in the [header](/docs/components/header/).
:::

### Size

It fills the width of its container. Inside `EuiPopover`, set a width or min and max width on the list's container.

The height is capped at 7.5 items. Pass `height="full"` to fill the container. The wrapper is a flex column, so the list stretches to its container.

### Long text

Long text truncates by default (`listProps.textWrap="truncate"`). Configure this with `listProps.truncationProps`, globally or per option.

### Virtualization

With virtualization on, every row must be the same height. Set `listProps.rowHeight` (default 32px) if custom content is taller.

Set `listProps.isVirtualized={false}` to let rows fit their content, or to render all options in tests. Avoid it with many options.

### Selection icons

Hide the selection icons with `listProps.showIcons={false}` when selecting an option navigates away.

## API

<!-- eui-api definitions="EuiSelectable:selectable/selectable,EuiSelectableMessage:selectable/selectable_message/selectable_message" -->

## Related guidance

- [Combo box](/docs/components/combo-box/)
- [Filter group](/docs/components/filter-group/)
- [Popover](/docs/components/popover/)
