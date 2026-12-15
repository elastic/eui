---
title: Search bar
description: 'A toolbar that lets users build a search query by typing query syntax or using filters.'
docs_path: search-bar
---

# Search bar

`EuiSearchBar` is a toolbar for creating a search query. Users enter the query syntax in a search box, or click the configured filters.

:::{tip} Elasticsearch Query DSL only
`EuiSearchBar` usage is specific to the [Elasticsearch Query DSL](https://www.elastic.co/guide/en/elasticsearch/reference/current/query-dsl.html) (domain specific language). For more generic search use cases, use the basic [EuiFieldSearch](/docs/components/field-search/).
:::

<!-- eui-story id="forms-euisearchbar-euisearchbar--basic" label="EuiSearchBar" height="68" width="768" -->

## Types

Users can type query syntax in the search box. To help them, you can add filters. Filters are UI controls that change the query. The available filter types are:

- `field_value_selection` - manipulates field and value clauses. The filter is tied to a field name and gives the user a list of values to choose from. In single select mode, one field clause is added and replaced when the user changes the selection. In multi select mode, a new clause is added for each selected value. These field clauses are AND'd.
- `field_value_toggle` - manipulates a single field and value clause. The filter is tied to a field name and a value. A click on the button adds or removes the clause.
- `field_value_toggle_group` - like `field_value_toggle`, but you define multiple values that show as a group of toggle buttons.
- `is` - a toggle button tied to a flag name. A click adds or removes an `is:` clause.
- `custom_component` - renders your own component as a filter. See "Custom filters" below.

## Usage

### Query syntax

The query language is not a full search language for arbitrary data, like the one needed in the Discover app in Kibana. It does provide some useful features:

- **Search terms** - free text words, for example `website -production` finds items with the term "website" but not "production". Terms are AND'd together by default.
- **Phrases** - surround multiple words with quotes, for example `"website url"`.
- **Field and value search** - search for terms in specific fields, for example `tag:bug -severity:high` finds items with "bug" in the `tag` field but not "high" in the `severity` field. You can also define range queries on numeric and date fields. `followers>=10` matches items with 10 or more followers, and `created>'12 Jan 2018'` matches items created after 12 January 2018.
- **`is` clauses** - a boolean filter over a flag, for example `is:open -is:assigned` finds items flagged as `open` but not as `assigned`.
- **`or` groups** - OR multiple clauses together, for example `(is:active OR owner:dewey) followers>5` finds items that are `active` or owned by `dewey`, and have more than 5 followers.
- **Operators** - `:` for a partial text match, `=` for an exact text match, `>` greater than, `>=` greater than or equal, `<` less than and `<=` less than or equal.

### Date parsing

Date values can be used for equality or range tests when the `box.schema` prop sets the field type to `date`. Date values must be in single quotes, for example `created:'2019-01-01'` or `created>='3rd January 2017'`.

The parser understands these formats:

- relative, `yesterday`, `today` and `tomorrow`
- absolute, parsed by the Moment.js [`utc` method](https://momentjs.com/docs/#/parsing/utc/)

### Schema and validation

Use `box.schema` to describe the fields users can search, with `fields` (each with a `type`), `flags` for `is` clauses and `recognizedFields`. Set `strict` to reject unknown fields and flags. A field can define a `validate` function that throws an error for invalid values. The message shows as the query error.

<!-- eui-story id="forms-euisearchbar-euisearchbar--with-schema" label="EuiSearchBar schema" height="100" width="768" -->

### Search as you type

Set `box.incremental` to search as the user types.

<!-- eui-story id="forms-euisearchbar-euisearchbar--incremental" label="EuiSearchBar incremental" height="96" width="768" -->

### Validation error

By default, `EuiSearchBar` shows a built-in tooltip when the user types an invalid query. The tooltip informs sighted users, and screen reader users, when no other error UI exists.

To provide your own error UI, set `showErrorTooltip={false}` to hide the built-in tooltip.

:::{accessibility} Use `aria-describedby` with `showErrorTooltip={false}`
If you hide the built-in tooltip, you must make sure screen readers still announce the validation error. Pass `aria-describedby` in the `box` prop, pointing at the `id` of your own error message. Wrapping the search bar in an `EuiFormRow` does not do this, because the search bar is not a form control.
:::

The example below shows your own error message under the search bar.

<!-- eui-story id="forms-euisearchbar-euisearchbar--with-validation" label="EuiSearchBar validation" height="68" -->

### Controlled search bar

A parent component can control the query. Pass the `query` prop and store the new query from `onChange` in state, then pass it back into the search bar. `onChange` also reports parse `error`s. Use `defaultQuery` to set only the initial query when you do not control the bar.

<!-- eui-story id="forms-euisearchbar-euisearchbar--controlled" label="EuiSearchBar controlled" height="164" width="768" -->

### Filters

Pass filters with the `filters` prop. For `field_value_selection`, `multiSelect` sets the mode: `false` for single select, `true` or `'and'` to add a clause for each value, and `'or'` to combine the values into an OR group. `options` can be an array or a function that loads them. Use `cache` (in milliseconds) to keep loaded options.

<!-- eui-story id="forms-euisearchbar-euisearchbar--with-filters" label="EuiSearchBar filters" height="240" width="768" -->

### Custom filters

Use a `custom_component` filter to build your own filter dropdown that controls how users search. Your component receives the current `query` and an `onChange` callback. The example uses a button that adds a `tag` clause.

<!-- eui-story id="forms-euisearchbar-euisearchbar--custom-filter" label="EuiSearchBar custom filter" height="116" width="768" -->

Change the query with the `Query` methods, such as `addSimpleFieldValue`, `addOrFieldValue`, `removeOrFieldClauses` and `removeAllClauses`. Read it with `getSimpleFieldClause`, `getOrFieldClause` and `hasClauses`. To build the dropdown, combine `EuiFilterButton` and `EuiPopover`.

### Syntax hint

Use `hint` to render a hint below the search bar, with `content` and optional `popoverProps`. Use it for syntax help.

<!-- eui-story id="forms-euisearchbar-euisearchbar--with-hint" label="EuiSearchBar hint" height="140" width="768" -->

## Guidelines

### Labels

Avoid long labels, but don't sacrifice clarity. Say what the field is in the label. If needed, put additional information in help text and tooltips. Don't put everything in the label, it is hard to scan.

For example, use the label "Version" with the help text "Use the `major.minor` format. You can use wildcards `*` to span over multiple versions." Don't use the label "Numeric version (e.g. `2.*`)".

### Hint text

Place hints and instructions outside a text field, so they are always visible to the user. Keep hint text short, two sentences at most, written as complete sentences with ending punctuation. Use hint text to:

- Explain why you are asking a certain question: "We will only email you if there is a problem with your order."
- Give clarifying details on what to type: "Enter the full 32-character ID."
- Tell the user where to find the information you are asking for: "Find the Elasticsearch cluster ID on the main administration page of your deployment."

### Placeholder text

#### In fields

Use `placeholder` to describe the expected value or to give a useful example, for example `+33600000000` for a phone number. Don't start it with "for example" or "e.g.".

Add placeholder text in addition to the label and help text, not as a replacement. Put information that is essential to complete the form outside the field, so it is always visible. Omit the placeholder if it adds no value, and keep it short. Don't use filler such as "Type here".

When space is limited and the UI is very simple, you can use labels as placeholder text, for example "Key" and "Value" fields in a row with an "Add" button. This must stay an exception. If space allows it, put labels outside the fields.

#### In search bars

In a search bar, be specific about what users can enter. Give a hint at things they might want to search for, and state the action the user performs (find, search) instead of the field functionality (jump to). For example, use "Find apps and content. Ex: Discover". Don't use an ellipsis, as in "Search...".

## API

<!-- eui-api definitions="EuiSearchBar:search_bar/search_bar,EuiSearchBarFilters:search_bar/search_filters" -->

## Related guidance

- [Field search](/docs/components/field-search/)
