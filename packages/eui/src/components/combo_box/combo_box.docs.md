---
title: Combo box
description: 'Let users search a list and select one or more options, or create their own.'
docs_path: combo-box
---

# Combo box

`EuiComboBox` is a text input with a dropdown of options. Use it when:

- there are many options and users need to search,
- users need to select more than one option, or
- users may add their own value.

<!-- eui-story id="forms-euicombobox--documentation" label="EuiComboBox" height="320" -->

## Usage

- `singleSelection` allows one option. `{ asPlainText: true }` shows it as text instead of a pill.
- `onCreateOption` lets users add values. Add help text, because this is easy to miss. `noSuggestions` allows only custom values.
- `onSearchChange` searches asynchronously. Set `isLoading` while it runs.
- Group options with `{ label, options: [...] }`. Group labels are not searched.
- Options accept `prepend`, `append` and `toolTipContent`. Use `renderOption` only when these are not enough, and set `rowHeight` to match.
- Long lists are virtualized. `rowHeight="auto"` turns virtualization off, which slows large lists.
- `sortMatchesBy="startsWith"` lists options that start with the search text first. `optionMatcher` replaces the default match.
- `delimiter` (for example `,`) turns pasted lists into options.
- Long option text is truncated. Configure it with `truncationProps`.

## Guidelines

- Give every combo box an accessible name with `aria-label`, `aria-labelledby` or an `EuiFormRow` label.
- Avoid duplicate option labels. If you need them, give each option a unique `key`.

## API

<!-- eui-api definitions="EuiComboBox:combo_box/combo_box" -->

## Related guidance

- [Component comparison](/docs/components/forms/selection/overview/)
