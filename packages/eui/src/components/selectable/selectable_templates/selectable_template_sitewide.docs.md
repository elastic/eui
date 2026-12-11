---
title: Selectable template sitewide
description: 'A search input with a popover list of options, for global search across products.'
docs_path: selectable-template-sitewide
---

# Selectable template sitewide

`EuiSelectableTemplateSitewide` is a search input that opens a popover with a list of options. It wraps `EuiSelectable` to give Elastic products the same global search pattern.

<!-- eui-story id="templates-euiselectabletemplatesitewide--documentation" label="EuiSelectableTemplateSitewide" height="320" overlay -->

## Usage

- Pass `options` and an `onChange` handler. The selected option has `checked: 'on'`. Handle the selection in `onChange`.
- Options have no buttons or links. Use the `EuiSelectableTemplateSitewideOption` type for `icon`, `avatar` and `meta`.
- Search filters the options and highlights the matching part of the label.
- Pass `popoverTitle` or `popoverFooter` to add content to the popover.
- Pass `popoverProps` to set `EuiPopover` props. The default width is `600`.
- Pass `popoverButton` to show a button that opens the popover, with the search inside it. Use `popoverButtonBreakpoints` to show the button only at named breakpoints.
- Use `colorModes` to set the color mode of the search input and the popover. Values are `default`, `global`, `light`, `dark` and `inverse`.

## Guidelines

- Use `icon` only for options that open an application. Don't use it for lower-level items, such as a single dashboard.
- Use `avatar` for the Kibana space of an item, and only when multiple spaces exist.
- Use `meta` only for lower-level items. The types `application`, `deployment`, `article`, `case` and `platform` have predefined styles.
- Use `searchableLabel` to search on more text than the `label` shows.
- The template has no keyboard shortcut. Add your own, such as Command + K.

## API

<!-- eui-api definitions="EuiSelectableTemplateSitewide:selectable/selectable_templates/selectable_template_sitewide" -->

## Related guidance

- [Selectable](/docs/components/selectable/)
- [Popover](/docs/components/popover/)
