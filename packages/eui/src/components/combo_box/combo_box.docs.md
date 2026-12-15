---
title: Combo box
description: 'Let users search a list and select one or more options, or create their own.'
docs_path: combo-box
---

# Combo box

`EuiComboBox` lets users select one or more options. It supports searching from a list and creating custom values. It displays a text input with a dropdown of options.

Use it when:

- there are many options and users need to search,
- users need to select multiple options, or
- users should be able to add their own custom value.

For more details on which selection component to use, see the [component comparison](/docs/patterns/selection-controls/).

<!-- eui-story id="forms-euicombobox--basic" label="EuiComboBox" height="320" controls="compressed,fullWidth,isClearable,isInvalid" -->

:::{tip} Wrap your form controls in a form row
Use [`EuiFormRow`](/docs/components/form-row/) to associate the combo box with a label, help text and error text. `EuiFormRow` controls the `id` of its wrapped child to link them.
:::

## Types

### Multiple selection

By default users can pick several options. The selected options show as pills in the input.

When many options are selected, `selectionDisplay="wrap"` (the default) grows the control to show every selection. Set `selectionDisplay="collapse"` to keep the control on a single row. The last visible selection is truncated to use the remaining space, and selections that don't fit fold into a "+N" badge. Clicking or keyboard-activating the badge lists the hidden values. When the combo box is disabled, the badge shows the count but can't be opened.

<!-- eui-story id="forms-euicombobox--multiple-selection" label="EuiComboBox multiple selection" height="320" controls="selectionDisplay" -->

### Single selection

To allow only one option, set `singleSelection`. You may want to render the selected option as plain text instead of a pill. To do that, pass `singleSelection={{ asPlainText: true }}`.

<!-- eui-story id="forms-euicombobox--single-selection" label="EuiComboBox single selection" height="320" -->

## Usage

### Disabled

Set `isDisabled` to disable the combo box. To disable a single option, set `disabled` on it.

<!-- eui-story id="forms-euicombobox--disabled" label="EuiComboBox disabled" height="80" controls="isDisabled" -->

### Custom options

`onCreateOption` lets users add values that are not in the list. Creating custom options might not be obvious to users, so provide help text that explains it. To change the text of the custom option in the list, pass `customOptionText`. You can use `{searchValue}` in it.

<!-- eui-story id="forms-euicombobox--custom-values" label="EuiComboBox custom values" height="320" -->

`onCreateOption` receives the search value and the flattened list of options. Return `false` to explicitly reject the input. Otherwise the combo box clears the search value.

#### Single selection with custom options

To let the user select a single option and also create a custom one, use `singleSelection` together with `onCreateOption`. Adding a custom option closes the list.

<!-- eui-story id="forms-euicombobox--single-selection-with-custom-options" label="EuiComboBox single selection with custom options" height="320" -->

#### Disallowing custom options

Leave out `onCreateOption` to disallow the creation of custom options.

#### Custom options only, with validation

Set `noSuggestions` to hide the suggestions list and only allow the creation of custom options. Validate the input in `onCreateOption`, and return `false` to reject it. Use `onSearchChange` to set `isInvalid` and show an error while the user types.

<!-- eui-story id="forms-euicombobox--custom-options-only" label="EuiComboBox custom options only" height="140" -->

### Delimiter

Pass a unique character to `delimiter` to aid option creation. This is best used when content may be pasted from elsewhere, such as a comma-separated list. Pasted or typed text is split at the delimiter, and each part becomes its own option.

<!-- eui-story id="forms-euicombobox--delimiter" label="EuiComboBox delimiter" height="140" -->

### Async

Use `onSearchChange` to handle searches asynchronously, and set `async`. Set `isLoading` to let users know that something async is happening. The example below simulates a request with a delay.

<!-- eui-story id="forms-euicombobox--async" label="EuiComboBox async" height="320" -->

### Groups

You can group options together with `{ label, options: [...] }`. Group labels are not matched against the search value. The example below shows two groups.

<!-- eui-story id="forms-euicombobox--option-groups" label="EuiComboBox groups" height="320" -->

### Prepend and append

Use `prepend` and `append` on the combo box to add content before and after the input, such as a label or a button.

<!-- eui-story id="forms-euicombobox--with-prepend-and-append" label="EuiComboBox prepend and append" height="80" -->

### Option rendering

Two object properties enhance the content of an option: `option.prepend` and `option.append`. They add nodes before and after the option label, to both the dropdown option and the selected pill. They are not included in the searchable content, because matching only uses `label`.

<!-- eui-story id="forms-euicombobox--custom-option-content" label="EuiComboBox option content" height="320" -->

#### Custom dropdown content

It is best to stick to `option.label`, `option.append` and `option.prepend`. If you need more, pass a custom `renderOption` function. It receives the `option` and the `searchValue` to use for highlighting. Use the `value` of the option to store metadata for use in this callback.

Virtualization requires that each option has the same height. Render options so that wrapping text is truncated instead of changing the height, and set a matching `rowHeight`.

<!-- eui-story id="forms-euicombobox--custom-render-option" label="EuiComboBox custom renderOption" height="320" -->

### Pill colors

Colors are useful for visualization or tagging systems. Pass a `color` in an option. It can be a hex value (like `#000`) or any other named color value that `EuiBadge` accepts. For readable text on colored pills, use the colors from `useEuiPaletteColorBlindBehindText`.

<!-- eui-story id="forms-euicombobox--pill-colors" label="EuiComboBox pill colors" height="320" -->

### Tooltips

Add tooltips to options with `toolTipContent`. Use `toolTipProps` to pass more `EuiToolTip` props to the tooltip.

<!-- eui-story id="forms-euicombobox--tooltips" label="EuiComboBox tooltips" height="320" -->

### Truncation

By default, long option text is truncated at the end of the string. Use `truncationProps`, which accepts almost any `EuiTextTruncate` prop, to configure this. You can set it on the combo box, and override it on each option. When the user searches, custom truncation props are ignored. The highlighted search text always takes precedence.

<!-- eui-story id="forms-euicombobox--truncation" label="EuiComboBox truncation" height="320" -->

:::{note} Setting `rowHeight` to `auto` disables truncation completely
:::

### Multiple lines

Only in the rare case that you need text to wrap onto multiple lines instead of being truncated, set `rowHeight="auto"`. This disables virtualization for the options list. Highlighting still works, but text truncation properties are ignored.

<!-- eui-story id="forms-euicombobox--multiple-lines" label="EuiComboBox multiple lines" height="320" -->

:::{warning} Disabling virtualization has an impact on performance with large lists
All list elements are rendered to the DOM.
:::

### Virtualized

`EuiComboBox` uses [react-window](https://github.com/bvaughn/react-window) to render only the visible options, so it stays fast no matter how many options there are.

<!-- eui-story id="forms-euicombobox--virtualized" label="EuiComboBox virtualized" height="320" -->

### Containers

The combo box uses portals, so it works within other portal-using components such as modals and popovers.

<!-- eui-story id="forms-euicombobox--inside-popover" label="EuiComboBox inside a popover" height="400" -->

### Matches

#### Case-sensitive matching

Set `isCaseSensitive` to make option matching case sensitive.

<!-- eui-story id="forms-euicombobox--case-sensitive" label="EuiComboBox case-sensitive matching" height="320" controls="isCaseSensitive" -->

#### Sorting matches

By default, matched options keep their original order. To show options that start with the searched string at the top of the list, pass `sortMatchesBy="startsWith"`.

<!-- eui-story id="forms-euicombobox--sort-matches" label="EuiComboBox sorting matches" height="320" -->

#### Custom option matcher

By default, the combo box uses a partial equality string matcher. It shows all options whose labels include the searched string and respects `isCaseSensitive`.

In rare cases you may want to change this. Pass a function of type `EuiComboBoxOptionMatcher` to `optionMatcher`. It returns `true` for options that should be visible for the given search string.

<!-- eui-story id="forms-euicombobox--custom-option-matcher" label="EuiComboBox custom option matcher" height="320" -->

## Guidelines

### Labels

Give every combo box an accessible name. Use an `EuiFormRow` label, or `aria-label` when there is no visible label.

Avoid long labels, but don't sacrifice clarity. Say what the field is in the label, and put additional information in help text and tooltips.

#### Accessible label with aria-labelledby

Sometimes it is preferable to label a combo box with a heading or paragraph. Create a unique ID for the text element with `useGeneratedHtmlId`, then pass it to `aria-labelledby`.

<!-- eui-story id="forms-euicombobox--labelled-by-heading" label="EuiComboBox labelled by a heading" height="320" -->

#### Duplicate labels

In general, don't use duplicate labels on options, because users have no way to tell them apart. If you need duplicate labels, give each option a unique `key`.

<!-- eui-story id="forms-euicombobox--duplicate-labels" label="EuiComboBox duplicate labels" height="320" -->

### Hint text

Place hints and instructions outside the combo box, in help text, so they are always visible. Keep them short, two sentences at most, written as complete sentences with ending punctuation. Use hint text to:

- Explain why you are asking a certain question.
- Give clarifying details on what to choose or type.
- Tell the user where to find the information you are asking for.

### Placeholder text

Use `placeholder` to describe the expected value or give a useful example. Add it in addition to the label and help text, not as a replacement. Omit it if it adds no value, and keep it short. Don't start it with "for example" or "e.g." and don't use text such as "Type here".

## API

<!-- eui-api definitions="EuiComboBox:combo_box/combo_box" -->

## Related guidance

- [Component comparison](/docs/patterns/selection-controls/)
