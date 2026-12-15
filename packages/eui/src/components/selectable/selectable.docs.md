---
title: Selectable
description: 'A list of options with optional search, for single or multiple selection.'
docs_path: selectable
---

# Selectable

`EuiSelectable` makes the pattern of a selectable list, with or without search, consistent across implementations. It is the same concept used in [EuiComboBox](/docs/components/combo-box/) and [EuiFilterGroup](/docs/components/filter-group/).

<!-- eui-story id="forms-euiselectable--basic" label="EuiSelectable" height="156" controls="isInvalid,isLoading" -->

## Types

`EuiSelectable` is the base list. Use [combo box](/docs/components/combo-box/) when the list sits behind a text input. Use [selectable template sitewide](/docs/components/selectable-template-sitewide/) for a global search popover.

## Usage

### The basics

At its simplest, `EuiSelectable` needs an array of `options` and an `onChange` handler that passes back the changed `options` array. `children` is a function that returns the `list` and `search` nodes.

Selection is stored in `option.checked`. `EuiSelectable` can exclude selections or include some of them (mixed), so `checked` is one of `undefined`, `'on'`, `'off'` or `'mixed'`.

:::{tip} Selected options are based on the checked = on property
`'on'` is the default for selected options when `allowExclusions` is `false`.
:::

### Searchable

Add the `searchable` prop to add a search field to the list. Pass `searchProps` to configure the `EuiFieldSearch` that is used. Its `onChange` returns the search value and, as a second parameter, the list of matching options.

<!-- eui-story id="forms-euiselectable--searchable" label="EuiSelectable searchable" height="156" -->

:::{tip} Search is a string match
The search is performed as a string match against `option.label`, unless a separate `option.searchableLabel` is provided.
:::

### Single selection

Use `singleSelection` to restrict selection to one option at a time. `true` allows zero or one selected option. `"always"` requires one option to be selected at all times. The default is `false`.

<!-- eui-story id="forms-euiselectable--with-single-selection" label="EuiSelectable single selection" height="124" controls="singleSelection" -->

### Options can be excluded

Add `allowExclusions` to let users cycle options through the checked states: on, off and unselected (`undefined`).

<!-- eui-story id="forms-euiselectable--with-exclusions" label="EuiSelectable exclusions" height="124" -->

### Options can be mixed (indeterminate)

Set `checked: 'mixed'` on an option to show an indeterminate state. Only your app can set this state. Use it to show that another state controlled by the `EuiSelectable` has some, but not all, items selected.

When a user clicks a mixed option, it cycles to "on". After that it cycles between on, off (if `allowExclusions` is `true`) and unselected. Users can't cycle back to mixed.

<!-- eui-story id="forms-euiselectable--with-mixed-option" label="EuiSelectable mixed option" height="124" -->

### Messages and loading

The component has built-in messages for the loading, empty and no search results states. To show your own messages, pass `loadingMessage`, `emptyMessage`, `errorMessage` or `noMatchesMessage`.

You can also replace the whole `list` with your own message for any state. In that case, wrap your message in `EuiSelectableMessage`.

<!-- eui-story id="forms-euiselectable--with-custom-messages" label="EuiSelectable custom messages" height="60" -->

### Sizing and containers

The `list` and `search` nodes come from the `children` function, so you can wrap each of them in anything you want.

#### Width and height

The width is always 100% of the container, and the search input stretches too. Inside an `EuiPopover`, set a width (or min and max values) with CSS on the element that contains the list, to avoid expanding and contracting.

By default, the height is capped at 7.5 items. The last item shows half way to hint that more options are available to scroll to. To stretch the list to fill its container, pass `height="full"`. A number sets a maximum height in pixels.

<!-- eui-story id="forms-euiselectable--with-height" label="EuiSelectable height" height="148" -->

#### Flexbox

The wrapping container uses `display: flex` with a column layout. This lets you opt in to letting the height of the list stretch to fill its container, for example in a flyout or popover.

<!-- eui-story id="forms-euiselectable--with-full-height" label="EuiSelectable full height" height="228" -->

### Truncation

`EuiSelectable` defaults to `listProps.textWrap="truncate"`, which truncates long option text at the end of the string.

Use `listProps.truncationProps` to configure this. It accepts almost any prop of `EuiTextTruncate`, such as `truncation` (`end`, `start`, `startEnd` or `middle`) and `truncationOffset`. Set it on `EuiSelectable`, or on each option with `option.truncationProps`. An option's settings override the list's.

<!-- eui-story id="forms-euiselectable--with-truncation-props" label="EuiSelectable truncation" height="124" -->

Set `textWrap="wrap"` to show the full text instead. This only works when virtualization is off. See "Row height and virtualization".

### Tooltips

When users need longer information outside of truncated text, add a tooltip description to an option with `toolTipContent`. Customize the tooltip with `toolTipProps`, which accepts the props of `EuiToolTip`.

<!-- eui-story id="forms-euiselectable--with-option-tool-tip" label="EuiSelectable tooltips" height="124" -->

### Tooltips on disabled options

To add a tooltip to a disabled option, set `hasAriaDisabled: true` alongside `disabled: true` on the option. The option stays focusable but is excluded from selection. This is useful to explain why an option is unavailable.

<!-- eui-story id="forms-euiselectable--with-disabled-option-tool-tip" label="EuiSelectable disabled option tooltip" height="124" -->

### Rendering the options

Add `option.prepend` and `option.append` to enhance the content of an option. They add nodes before and after the label. They are not included in the searchable content, because search only matches the label.

<!-- eui-story id="forms-euiselectable--with-prepend-and-append" label="EuiSelectable prepend and append" height="124" -->

#### Selection icons

Hide the check and cross icons that indicate selection with `listProps.showIcons={false}`. This is useful when selecting an option navigates elsewhere, or when selected options are hidden from the list.

<!-- eui-story id="forms-euiselectable--without-icons" label="EuiSelectable without icons" height="124" -->

#### Group labels

Set `option.isGroupLabel` to `true` to add an option that is a header for the options that follow it. It takes no mouse handlers and renders like a title.

<!-- eui-story id="forms-euiselectable--with-group-labels" label="EuiSelectable group labels" height="220" -->

#### Row height and virtualization

When virtualization is on, every row must be the same height. The list needs it to scroll to the selected or highlighted option. `listProps.rowHeight` (in pixels) is applied directly to each option and hides any overflow.

If `listProps.isVirtualized` is `false`, each row fits its content. You can then also remove truncation with `textWrap="wrap"`. This is useful for dynamic options, but it can be expensive, because all off-screen options are rendered to the DOM. Don't turn virtualization off for large numbers of options. If you must, load more options asynchronously.

<!-- eui-story id="forms-euiselectable--with-text-wrap" label="EuiSelectable without virtualization" height="132" -->

##### Testing environment

In a testing environment, virtualization prevents all options from rendering to the DOM, which can make test selectors fail. Set `listProps.isVirtualized` to `false` to disable it. When you test `EuiSelectable` directly, pass `listProps={{ isVirtualized: false }}`. Alternatively, mock `EuiSelectable` globally:

```js
jest.mock("@elastic/eui", () => {
  const { EuiSelectable } = jest.requireActual("@elastic/eui");
  return {
    ...jest.requireActual("@elastic/eui"),
    EuiSelectable: (props: EuiSelectableProps) => {
      return (
        <EuiSelectable
          {...props}
          listProps={{ ...props.listProps, isVirtualized: false }}
        />
      );
    },
  };
});
```

#### Custom content

Stick to `option.label`, `option.append`, `option.prepend` and `listProps.showIcons` when you can. For anything else, pass a `renderOption` function. It receives the `option` and the `searchValue`, to use for highlighting.

To provide data for `renderOption` that does not match the standard option API, use `option.data`. It is available on the `option` parameter. The example below shows a badge with the country code from `option.data`.

<!-- eui-story id="forms-euiselectable--with-custom-content" label="EuiSelectable custom content" height="156" -->

If your custom content is taller than the default `listProps.rowHeight` of 32px, pass a custom `rowHeight`.

### Custom option matcher

By default, `EuiSelectable` uses a partial string match and shows all options whose labels include the search string. In rare cases you may want to change this. Pass a function of type `EuiSelectableOptionMatcher` to `optionMatcher`. It must return `true` for options that should be visible for the search string.

<!-- eui-story id="forms-euiselectable--with-option-matcher" label="EuiSelectable option matcher" height="188" -->

## Guidelines

### Navigation

:::{warning} It's not intended for primary navigation
`EuiSelectable` is not intended for [primary navigation](/docs/components/list-group/). It can simplify building navigational popover menus, such as the spaces menu in the [header](/docs/components/header/).
:::

## API

<!-- eui-api definitions="EuiSelectable:selectable/selectable,EuiSelectableMessage:selectable/selectable_message/selectable_message,EuiSelectableOption:selectable/selectable_option,EuiSelectableSearchProps:selectable/selectable_search/selectable_search,EuiSelectableOptionsListProps:selectable/selectable_list/selectable_list,EuiSelectableListItemProps:selectable/selectable_list/selectable_list_item" -->

## Related guidance

- [Combo box](/docs/components/combo-box/)
- [Filter group](/docs/components/filter-group/)
- [Popover](/docs/components/popover/)
