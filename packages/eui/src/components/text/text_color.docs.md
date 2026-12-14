---
title: Text color
description: 'Colors individual pieces of text.'
docs_path: text-color
---

# Text color

`EuiTextColor` colors individual pieces of text. To color all text in a block, use the `color` prop on `EuiText`.

<!-- eui-story id="display-euitext-euitextcolor--documentation" label="EuiTextColor" height="44" controls="color" -->

## Usage

### Color values

Set `color` to `default`, `subdued`, `success`, `accent`, `accentSecondary`, `danger`, `warning`, `ghost` or `inherit`. `color` also accepts a `hex`, `rgb` or `rgba` value.

`ghost` is always white, whatever the theme. Use it on dark backgrounds.

### Wrapper or clone

By default, `EuiTextColor` renders a wrapper element. Set `cloneElement` to apply the color to a single child element instead. The child cannot be raw text.

Set `component` to `span` (default), `div` or `p`.

## API

<!-- eui-api definitions="EuiTextColor:text/text_color" -->

## Related guidance

- [Text](/docs/components/text/)
- [Text align](/docs/components/text-align/)
