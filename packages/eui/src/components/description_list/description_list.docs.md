---
title: Description list
description: 'A list of title and description pairs, such as key/value details.'
docs_path: description-list
---

# Description list

`EuiDescriptionList` lists pairs of information together. Pass an array to `listItems`, or build the list by hand with `EuiDescriptionListTitle` and `EuiDescriptionListDescription`.

<!-- eui-story id="display-euidescriptionlist--documentation" label="EuiDescriptionList" height="124" -->

## Usage

- Pass `listItems` as `{ title, description }` objects, or nest `EuiDescriptionListTitle` and `EuiDescriptionListDescription` as children.
- Set `type` to `column` to put titles and descriptions side by side. Use `responsiveColumn` to return to rows on small screens.
- Set `columnWidths` for `column` lists. Strings are CSS widths, such as `['100px', '200px']`. Numbers are a ratio, so `[1, 3]` gives the description 3x the title width.
- Set `type` to `inline` for a compact, blob-like list, for example JSON content.
- Set `textStyle="reverse"` to make the description more prominent. It works best for key/value content and does nothing on `inline` lists.
- Use `align` and `compressed` with `column` and `inline` types.
- Use `rowGutterSize` for vertical spacing. It does not affect `inline` lists.
- Use `columnGutterSize` for the space between title and description. It does not affect `inline` or `row` lists.
- To add a `className` or other props to the items from `listItems`, use `titleProps` and `descriptionProps`.

## API

<!-- eui-api definitions="EuiDescriptionList:description_list/description_list,EuiDescriptionListTitle:description_list/description_list_title,EuiDescriptionListDescription:description_list/description_list_description" -->
