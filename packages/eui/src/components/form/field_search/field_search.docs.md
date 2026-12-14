---
title: Field search
description: 'A single-line input for search queries, with search on enter or as the user types.'
docs_path: field-search
---

# Field search

`EuiFieldSearch` renders an `<input type="search">`. Use it to let users enter search queries.

<!-- eui-story id="forms-euifieldsearch--documentation" label="EuiFieldSearch" height="68" controls="compressed,isClearable,isInvalid,isLoading" -->

## Types

For a search with filters and a query language, use [search bar](/docs/components/search-bar/). For other text, use [field text](/docs/components/field-text/).

## Usage

### Labels and help text

Wrap it in `EuiFormRow` for a label, help text and error text. `EuiFormRow` sets the `id` of its child. With no visible label, set `aria-label`.

### Searching

`onSearch` receives the current value when the user presses <kbd>Enter</kbd>. Set `incremental` to call `onSearch` as the user types.

Use `isLoading` while searching.

### Clearing

Use `isClearable` to show a clear button.

### Attached content

Use `prepend` and `append` for elements attached to the input.

### Width and density

Use `fullWidth` to fill the container and `compressed` for dense layouts.

## Guidelines

Say what users can search for in the `placeholder`, for example "Find apps and content. Ex: Discover".

Name the action (find, search), not how the field works (jump to). Don't end the placeholder with an ellipsis.

## API

<!-- eui-api definitions="EuiFieldSearch:form/field_search/field_search" -->

## Related guidance

- [Search bar](/docs/components/search-bar/)
- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
