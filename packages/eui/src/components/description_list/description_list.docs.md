---
title: Description list
description: 'A list of title and description pairs, such as key/value details.'
docs_path: description-list
---

# Description list

`EuiDescriptionList` lists pairs of information together. Pass an array to `listItems`, or build the list by hand with `EuiDescriptionListTitle` and `EuiDescriptionListDescription`.

<!-- eui-story id="display-euidescriptionlist--documentation" label="EuiDescriptionList" height="124" controls="compressed,textStyle,type" -->

## Types

`row` (default) and `column` set how each title and description is laid out. `inline` is a compact, blob-like list, for example for JSON content. `responsiveColumn` uses columns on large screens and returns to rows on small ones.

## Usage

### Items

Pass `listItems` as `{ title, description }` objects, or nest `EuiDescriptionListTitle` and `EuiDescriptionListDescription` as children. To add a `className` or other props to the items from `listItems`, use `titleProps` and `descriptionProps`.

### Column widths

Set `columnWidths` for `column` lists. Strings are CSS widths, such as `['100px', '200px']`. Numbers are a ratio, so `[1, 3]` gives the description 3x the title width.

### Text style

Set `textStyle="reverse"` to make the description more prominent. It works best for key/value content and does nothing on `inline` lists.

### Spacing and alignment

Use `align` and `compressed` with `column` and `inline` types. `rowGutterSize` sets vertical spacing and does not affect `inline` lists. `columnGutterSize` sets the space between title and description and does not affect `inline` or `row` lists.

## API

<!-- eui-api definitions="EuiDescriptionList:description_list/description_list,EuiDescriptionListTitle:description_list/description_list_title,EuiDescriptionListDescription:description_list/description_list_description" -->
