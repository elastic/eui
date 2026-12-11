---
title: Text color
description: 'Colors individual pieces of text.'
docs_path: text-color
---

# Text color

`EuiTextColor` colors individual pieces of text. To color all text in a block, use the `color` prop on `EuiText`.

<!-- eui-story id="display-euitext-euitextcolor--documentation" label="EuiTextColor" height="44" -->

## Usage

- Set `color` to `default`, `subdued`, `success`, `accent`, `accentSecondary`, `danger`, `warning`, `ghost` or `inherit`.
- `ghost` is always white, whatever the theme. Use it on dark backgrounds.
- `color` also accepts a `hex`, `rgb` or `rgba` value.
- Set `cloneElement` to apply the color to a single child element instead of adding a wrapper. The child cannot be raw text.
- Set `component` to `span` (default), `div` or `p`.

## API

<!-- eui-api definitions="EuiTextColor:text/text_color" -->

## Related guidance

- [Text](/docs/components/text/)
- [Text align](/docs/components/text-align/)
