---
title: Field search
description: 'A single-line input for search queries, with search on enter or as the user types.'
docs_path: field-search
---

# Field search

`EuiFieldSearch` renders an `<input type="search">`. Use it to let users enter search queries.

<!-- eui-story id="forms-euifieldsearch--documentation" label="EuiFieldSearch" height="68" -->

## Usage

- Wrap it in `EuiFormRow` for a label, help text and error text. `EuiFormRow` sets the `id` of its child.
- With no visible label, set `aria-label`.
- `onSearch` receives the current value when the user presses <kbd>Enter</kbd>.
- Set `incremental` to call `onSearch` as the user types.
- Use `isClearable` to show a clear button.
- Use `prepend` and `append` for elements attached to the input.
- Use `isLoading` while searching, `fullWidth` to fill the container and `compressed` for dense layouts.

## Guidelines

- Say what users can search for in the `placeholder`, for example "Find apps and content. Ex: Discover".
- Name the action (find, search), not how the field works (jump to).
- Don't end the placeholder with an ellipsis.

## API

<!-- eui-api definitions="EuiFieldSearch:form/field_search/field_search" -->

## Related guidance

- [Search bar](/docs/components/search-bar/)
- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
