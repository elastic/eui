---
title: Search bar
description: 'A toolbar that lets users build a search query by typing query syntax or using filters.'
docs_path: search-bar
---

# Search bar

`EuiSearchBar` builds a query from typed text and filter controls.

:::{tip} Elasticsearch Query DSL only
**EuiSearchBar**'s syntax is specific to Elasticsearch's Query DSL. For generic search use cases, use `EuiFieldSearch`.
:::

<!-- eui-story id="forms-euisearchbar-euisearchbar--documentation" label="EuiSearchBar" height="68" width="768" -->

## Usage

### Query syntax

The query supports terms (`website -production`), phrases (`"website url"`), field values (`tag:bug -severity:high`), `is` clauses (`is:open`) and OR groups (`(is:active OR owner:dewey) followers>5`).

Operators are `:` for a partial match, `=` for an exact match, and `>`, `>=`, `<` and `<=` for ranges.

Dates need the `box.schema` field type `date` and single quotes, for example `created>='3rd January 2017'`. `yesterday`, `today` and `tomorrow` are also understood.

### Filters

Filter types are `field_value_selection`, `field_value_toggle`, `field_value_toggle_group` and `is`. Filters edit the query. `field_value_selection` supports `multiSelect` and loads `options` from a function. Use `cache` to keep loaded options.

### Controlled and uncontrolled query

Read the new query from `onChange`. It also reports parse `error`s.

To control the bar, store the query from `onChange` in state and pass it back as `query`. Otherwise, use `defaultQuery`.

### Search as you type

Set `box.incremental` to search as the user types.

### Schema and validation

Use `box.schema` with `strict` to reject unknown fields. A field can define `validate`.

`hint` shows a popover with syntax help.

## Guidelines

An invalid query shows a built-in tooltip. Hide it with `showErrorTooltip={false}` to render your own error UI.

:::{accessibility} Use `aria-describedby` with `showErrorTooltip={false}`
If you hide the built-in tooltip, you must make sure screen readers still announce the validation error. Pass `aria-describedby` in the `box` prop, pointing at the `id` of your own error message. `EuiFormRow` does not do this, because the search bar is not a form control.
:::

The example below shows your own error message under the search bar.

<!-- eui-story id="forms-euisearchbar-euisearchbar--documentation-validation" label="EuiSearchBar validation" height="68" -->

## API

<!-- eui-api definitions="EuiSearchBar:search_bar/search_bar,EuiSearchBarFilters:search_bar/search_filters" -->

## Related guidance

- [Field search](/docs/components/field-search/)
