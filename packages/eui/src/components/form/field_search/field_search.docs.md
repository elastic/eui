---
title: Field search
description: 'A single-line input for search queries, with search on enter or as the user types.'
docs_path: field-search
---

# Field search

`EuiFieldSearch` renders an `<input type="search">`. Use it to let users enter search queries.

<!-- eui-story id="forms-euifieldsearch--playground" label="EuiFieldSearch" height="68" controls="compressed,isClearable,isInvalid,isLoading" -->

## Types

For a search with filters and a query language, use [search bar](/docs/components/search-bar/). For other text, use [field text](/docs/components/field-text/).

## Usage

### Labels and help text

:::{tip} Wrap your form controls in a form row
Use [`EuiFormRow`](/docs/components/form-row/) to associate the field with a label, help text and error text. `EuiFormRow` controls the `id` of its wrapped child to link them.
:::

With no visible label, set `aria-label` on the field.

### Searching on enter key

Use the `onSearch` callback to receive the current value when the user presses <kbd>Enter</kbd>.

### Incremental search

To search as the user types, set `incremental` to `true`. `onSearch` is then called on every change and when the field is cleared.

The example below shows both modes. Toggle `incremental` to compare them.

<!-- eui-story id="forms-euifieldsearch--searching" label="EuiFieldSearch searching" height="104" controls="incremental" -->

### Clearing

`isClearable` is `true` by default. The clear button shows only when the field has a value and is not `readOnly` or `disabled`. Set `isClearable={false}` to hide it.

<!-- eui-story id="forms-euifieldsearch--not-clearable" label="EuiFieldSearch not clearable" height="68" controls="isClearable" -->

### Loading

Use `isLoading` while searching.

<!-- eui-story id="forms-euifieldsearch--loading" label="EuiFieldSearch loading" height="68" controls="isLoading" -->

### Attached content

Use `prepend` and `append` for elements attached to the input.

<!-- eui-story id="forms-euifieldsearch--with-attached-content" label="EuiFieldSearch attached content" height="68" -->

### Width and density

Use `fullWidth` to fill the container and `compressed` for dense layouts. Use `fullWidth` for isolated search bars, for example next to a search button.

<!-- eui-story id="forms-euifieldsearch--full-width-compressed" label="EuiFieldSearch width and density" height="60" controls="compressed,fullWidth" -->

## Guidelines

### Labels, hint text and placeholders

For guidance on labels, hint text and placeholders in fields, see [field text](/docs/components/field-text/).

### Placeholder text in search bars

Be specific about what users can search for. Give a hint at things they might want to search for, for example "Find apps and content. Ex: Discover".

State the action the user performs (find, search), not how the field works (jump to). Don't use an ellipsis, for example "Search...".

<!-- eui-do id="forms-euifieldsearch--placeholder-with-search-action" text="Give users a hint at things they might want to search for. State the action the user performs (find, search) instead of the field functionality (jump to)." height="68" -->
<!-- eui-dont id="forms-euifieldsearch--placeholder-with-ellipsis" text="Use an ellipsis." height="68" -->

## API

<!-- eui-api definitions="EuiFieldSearch:form/field_search/field_search" -->

## Related guidance

- [Search bar](/docs/components/search-bar/)
- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
