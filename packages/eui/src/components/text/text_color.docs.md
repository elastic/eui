---
title: Text color
description: 'Colors individual pieces of text.'
docs_path: text-color
---

# Text color

`EuiTextColor` colors individual pieces of text. To color all text in a block, use the `color` prop on `EuiText`.

<!-- eui-story id="display-euitext-euitextcolor--basic" label="EuiTextColor" height="44" controls="color" -->

## Usage

### Coloring text

There are two ways to color text. Wrap individual pieces of text in `EuiTextColor`, or pass `color` to `EuiText` to color all of its text. `EuiTextColor` also works inside a title.

<!-- eui-story id="display-euitext-euitextcolor--in-text" label="EuiTextColor in text" height="48" -->

### Color values

Set `color` to `default`, `subdued`, `success`, `accent`, `accentSecondary`, `danger`, `warning`, `ghost` or `inherit`. `color` also accepts a `hex`, `rgb` or `rgba` value for a custom color.

`ghost` is always white, whatever the theme. Use it on dark backgrounds.

### Wrapper or clone

By default, `EuiTextColor` renders a wrapper element. Set `cloneElement` to apply the color to a single child element instead. The child cannot be raw text.

<!-- eui-story id="display-euitext-euitextcolor--clone-element" label="EuiTextColor cloneElement" height="44" -->

Set `component` to `span` (default), `div` or `p`.

## API

<!-- eui-api definitions="EuiTextColor:text/text_color" -->

## Related guidance

- [Text](/docs/components/text/)
- [Text align](/docs/components/text-align/)
