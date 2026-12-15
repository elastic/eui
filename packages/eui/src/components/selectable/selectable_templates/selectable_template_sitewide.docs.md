---
title: Selectable template sitewide
description: 'A search input with a popover list of options, for global search across products.'
docs_path: selectable-template-sitewide
---

# Selectable template sitewide

`EuiSelectableTemplateSitewide` is a search input that opens a popover with a list of options. It wraps `EuiSelectable` to give Elastic products the same global search pattern.

<!-- eui-story id="templates-euiselectabletemplatesitewide--basic" label="EuiSelectableTemplateSitewide" height="320" overlay -->

## Types

`EuiSelectableTemplateSitewide` is an opinionated wrapper around [EuiSelectable](/docs/components/selectable/). It is a reusable template for the Elastic products that share the same global search capabilities. It creates the search input that triggers a popover with the list of options.

## Usage

### Search input

The search of `EuiSelectable` is still hooked up to the options you provide. It highlights the part of the label that matches the search string.

:::{note}
The example shows a keyboard shortcut (Command + K) that focuses the search input. The template does not come with this ability.
:::

### Popover

The popover can show a `popoverTitle` node and a `popoverFooter` node. Pass any of the `popoverProps` to set `EuiPopover` props. The default width is `600`.

<!-- eui-story id="templates-euiselectabletemplatesitewide--with-popover-title-and-footer" label="EuiSelectableTemplateSitewide popover title and footer" height="320" overlay -->

### Selection

The options render as list items with no interactive behavior, like buttons or links. You must handle the interaction. When the user selects an option, the component passes back the changed array of options, and the selected option has `checked: 'on'`.

<!-- eui-story id="templates-euiselectabletemplatesitewide--with-selection" label="EuiSelectableTemplateSitewide selection" height="320" overlay -->

### Popover toggle and responsiveness

By default, the search input renders inline and triggers a popover with the results. You can also trigger the whole selectable from a single button. Pass your own button to `popoverButton`, and the component uses it to trigger the popover and puts the search inside.

This is a good way to reduce the size of the component on smaller screens. The `popoverButtonBreakpoints` helper prop renders the `popoverButton` only when the window size matches the named breakpoints.

The example below shows the button. Click it to open the popover with the search inside.

<!-- eui-story id="templates-euiselectabletemplatesitewide--with-popover-button" label="EuiSelectableTemplateSitewide popover button" height="320" overlay -->

### Color modes

By default, `EuiSelectableTemplateSitewide` uses the `colorMode` of the nearest `EuiThemeProvider`. To override this, pass the `colorModes` prop. It lets you apply a different color mode to the search and to the popover. Values are `default`, `global`, `light`, `dark` and `inverse`.

<!-- eui-story id="templates-euiselectabletemplatesitewide--with-color-modes" label="EuiSelectableTemplateSitewide color modes" height="320" overlay -->

```tsx
<EuiSelectableTemplateSitewide colorModes={{ search: 'default', popover: 'inverse' }} />
```

### Options

The `options` are the most opinionated part of the template. Their display depends on the props you pass, and they extend the `EuiSelectable` option type. Use the `EuiSelectableTemplateSitewideOption` type. Every part is optional except the `label`.

```tsx
const options: EuiSelectableTemplateSitewideOption[] = [
  {
    label: 'Label',
    icon: { type: 'logoKibana' },
    avatar: { name: 'Default' },
    meta: [
      { text: 'Meta', type: 'application' },
      { text: 'Deployment', type: 'deployment' },
      { text: 'Default display' },
    ],
  },
];
```

- `label` (required): the name of the item. The search only matches the label by default.
- `searchableLabel`: text to search on instead of the label, for example the label combined with the meta data.
- `icon`: displays on the left, as an object of `EuiIcon` props. Size and color are predetermined but you can override them.
- `avatar`: displays on the right, as an object of `EuiAvatar` props. Type and size are predetermined but you can override them.
- `meta`: an array of text items on the bottom line, below the label and separated by bullets. It displays as simple text by default. If you pass one of the predetermined `type` values (`application`, `deployment`, `article`, `case` or `platform`), it is styled according to the design pattern. Set `highlightSearchString` on an item to highlight the matching text.

<!-- eui-story id="templates-euiselectabletemplatesitewide--with-rich-options" label="EuiSelectableTemplateSitewide options" height="320" overlay -->

## Guidelines

### Icons, avatars and meta

- Use `icon` only for the logo of a solution or application, when the option links to the application itself (the Dashboard app). Don't use it for lower-level items, such as individual dashboards.
- Use `avatar` for the Kibana space that the item is in, and only if multiple spaces are present.
- Use `meta` only when the option is a lower-level item, such as an individual dashboard.

:::{note}
To show a short list of recently viewed options, you can temporarily replace the `icon` of a subset of options.
:::

## API

<!-- eui-api definitions="EuiSelectableTemplateSitewide:selectable/selectable_templates/selectable_template_sitewide" -->

## Related guidance

- [Selectable](/docs/components/selectable/)
- [Popover](/docs/components/popover/)
