---
title: Search bar
description: 'A toolbar that lets users build a search query by typing query syntax or using filters.'
docs_path: search-bar
---

# Search bar

`EuiSearchBar` builds a query from typed text and filter controls. Its syntax is specific to the Elasticsearch Query DSL. For generic search, use `EuiFieldSearch`.

<!-- eui-story id="forms-euisearchbar-euisearchbar--documentation" label="EuiSearchBar" height="116" -->

## Usage

- Query syntax supports terms (`website -production`), phrases (`"website url"`), field values (`tag:bug -severity:high`), `is` clauses (`is:open`) and OR groups (`(is:active OR owner:dewey) followers>5`).
- Operators: `:` partial match, `=` exact match, `>`, `>=`, `<` and `<=`.
- Dates need the `box.schema` field type `date` and single quotes, for example `created>='3rd January 2017'`. `yesterday`, `today` and `tomorrow` are also understood.
- Filter types: `field_value_selection`, `field_value_toggle`, `field_value_toggle_group` and `is`. Filters edit the query.
- `field_value_selection` supports `multiSelect` and loads `options` from a function. Use `cache` to keep loaded options.
- Read the new query from `onChange`. It also reports parse `error`s.
- Pass `query` to control the bar. Store the query from `onChange` in state and pass it back. Use `defaultQuery` otherwise.
- Set `box.incremental` to search as the user types.
- Use `box.schema` with `strict` to reject unknown fields. A field can define `validate`.
- `hint` shows a popover with syntax help.

## Guidelines

- An invalid query shows a built-in tooltip. Hide it with `showErrorTooltip={false}` to render your own error UI.
- With `showErrorTooltip={false}`, pass `aria-describedby` in the `box` prop. Point it at the `id` of your error message. `EuiFormRow` does not do this, because the search bar is not a form control.

## API

<!-- eui-api definitions="EuiSearchBar:search_bar/search_bar,EuiSearchBarFilters:search_bar/search_filters" -->

## Related guidance

- [Field search](/docs/components/field-search/)
