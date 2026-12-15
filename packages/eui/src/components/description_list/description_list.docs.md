---
title: Description list
description: 'A list of title and description pairs, such as key/value details.'
docs_path: description-list
---

# Description list

`EuiDescriptionList` lists pairs of information together. Pass an array to `listItems`, or build the list by hand with `EuiDescriptionListTitle` and `EuiDescriptionListDescription`.

<!-- eui-story id="display-euidescriptionlist--basic" label="EuiDescriptionList" height="124" controls="compressed,textStyle,type" -->

## Types

### Row

`row` is the default. Each title is followed by its description, stacked vertically.

### Column

`column` shows titles and descriptions in two columns. Set `columnWidths`, `columnGutterSize` and `rowGutterSize` to adjust the layout (see [Column widths](#column-widths) and [Spacing](#spacing)).

### Responsive column

`responsiveColumn` uses the column layout on large screens and returns to rows on small screens.

### Inline

`inline` is a compact, blob-like list, for example for JSON content. Inline lists are smaller than other types because of their compact nature.

## Usage

### Items

Pass `listItems` as `{ title, description }` objects, or nest `EuiDescriptionListTitle` and `EuiDescriptionListDescription` as children to build the list by hand.

### Reverse style

Set `textStyle="reverse"` to swap the text styles of the title and description, so the description is more prominent. It works best for key/value content. It does nothing on `inline` lists.

### Column widths

`columnWidths` applies to `column` and `responsiveColumn` lists. The first value is the title column and the second is the description column.

Strings are CSS widths, such as `['100px', '200px']`. Numbers are a ratio, so `[1, 3]` gives the title 25% and the description 75% of the width. Strings also accept [CSS grid special units, sizing, keywords and sizing functions](https://css-tricks.com/snippets/css/complete-guide-grid/#aa-special-units-functions).

<!-- eui-story id="display-euidescriptionlist--column-widths" label="EuiDescriptionList column widths" height="84" -->

### Spacing

`rowGutterSize` sets the vertical spacing between items and does not affect `inline` lists. `columnGutterSize` sets the horizontal space between the title and the description and does not affect `inline` or `row` lists.

<!-- eui-story id="display-euidescriptionlist--spacing" label="EuiDescriptionList spacing" height="88" controls="columnGutterSize,rowGutterSize" -->

### Alignment and compression

`compressed` works with every `type` and reduces the text size. `align` is meant for `column` and `inline` lists.

<!-- eui-story id="display-euidescriptionlist--alignment" label="EuiDescriptionList alignment" height="84" controls="align" -->

### Passing className

To add a `className` or other props to the items created from `listItems`, use `titleProps` and `descriptionProps`.

## API

<!-- eui-api definitions="EuiDescriptionList:description_list/description_list,EuiDescriptionListTitle:description_list/description_list_title,EuiDescriptionListDescription:description_list/description_list_description" -->
