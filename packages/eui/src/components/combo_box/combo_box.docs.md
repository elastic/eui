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

<!-- eui-story id="forms-euicombobox--documentation" label="EuiComboBox" height="320" controls="compressed,fullWidth,isClearable,isInvalid" -->

## Single and multiple selection

By default users pick several options, shown as pills. Set `singleSelection` to allow one. Use `{ asPlainText: true }` to show the choice as plain text.

## Custom values

`onCreateOption` lets users add values that are not in the list. It is easy to miss, so say so in help text. The example below shows the help text and a created value.

<!-- eui-story id="forms-euicombobox--documentation-custom-values" label="EuiComboBox custom values" height="320" -->

## Async search

Search on the server with `onSearchChange`, and set `isLoading` while the request runs. The example below simulates a request with a delay.

<!-- eui-story id="forms-euicombobox--documentation-async" label="EuiComboBox async" height="320" -->

## Many options

Group options with `{ label, options: [...] }`. Group labels are not searched. The example below shows two groups.

<!-- eui-story id="forms-euicombobox--documentation-groups" label="EuiComboBox groups" height="320" -->

Long lists are virtualized, so a custom `renderOption` needs a matching `rowHeight`.

:::{note}
Setting `rowHeight` to `auto` disables truncation, so option text wraps.
:::

:::{warning}
`rowHeight="auto"` turns off virtualization. With large lists, this hurts performance because all options render to the DOM.
:::

## Accessibility

Give every combo box an accessible name with `aria-label`, `aria-labelledby` or an `EuiFormRow` label. Avoid duplicate option labels. If you need them, give each option a unique `key`.

## API

<!-- eui-api definitions="EuiComboBox:combo_box/combo_box" -->

## Related guidance

- [Component comparison](/docs/patterns/selection-controls/)
