---
title: Text
description: 'Applies standard typography styling and spacing to raw HTML.'
docs_path: text
---

# Text

`EuiText` is a catch-all wrapper that applies the standard typography styles and spacing to naked HTML.

<!-- eui-story id="display-euitext-euitext--documentation" label="EuiText" height="140" -->

## Usage

- Pass raw HTML elements only. Forced styles mean other content breaks.
- Make the HTML elements direct children of `EuiText`. Do not wrap them in a `div` or `span`.
- Avoid nesting React components, which can break their styling.
- Set `size` to `xs`, `s` (default), `m` or `relative`. `relative` sets `font-size` from a parent container.
- Set `grow={false}` to add a `max-width` for readable line length.
- Set `color` to color all text. It accepts the same values as `EuiTextColor`.
- Set `textAlign` to `left`, `center` or `right` to align all text.
- Set `component` to `div` (default), `span` or `p`. Inside `p`, pass only text.

## API

<!-- eui-api definitions="EuiText:text/text" -->

## Related guidance

- [Text color](/docs/components/text-color/)
- [Text align](/docs/components/text-align/)
- [Title](/docs/components/title/)
