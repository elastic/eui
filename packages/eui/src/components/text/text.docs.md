---
title: Text
description: 'Applies standard typography styling and spacing to raw HTML.'
docs_path: text
---

# Text

`EuiText` is a catch-all wrapper that applies the standard typography styles and spacing to naked HTML.

<!-- eui-story id="display-euitext-euitext--basic" label="EuiText" height="140" controls="size,textAlign" -->

## Types

`EuiText` styles raw HTML. To color or align only part of the text, wrap that part in [Text color](/docs/components/text-color/) or [Text align](/docs/components/text-align/). For headings that are not part of running text, use [Title](/docs/components/title/).

## Usage

### Raw HTML

Because of its forced styles, `EuiText` only accepts raw XHTML. It styles headings (`h1` to `h6`), paragraphs, lists, definition lists, blockquotes, `pre` and `code`, `small` and `kbd`. Add the `eui-definitionListReverse` class to a `dl` to put the term after its description.

:::{warning}
Make the XHTML elements direct children of `EuiText`. Do not wrap them in a `div` or `span`, so the styles apply correctly. Avoid nesting React components, which can break their styling.
:::

Set `component` to `div` (default), `span` or `p`. Inside `p`, pass only text.

### Text sizes

Set `size` to scale text relative to the default `s`, which is about 14px and aligned with the unstyled body base. The options are `xs`, `s` (default) and `m`. The goal is that every line height lands on the `4px` baseline grid.

`relative` sets `font-size` from the value of a parent container.

### Line length

Set `grow={false}` to add a `max-width` to the whole component. This keeps the line length readable.

<!-- eui-story id="display-euitext-euitext--limited-line-length" label="EuiText limited line length" height="88" controls="grow" -->

### Coloring text

Set `color` to color all the text in the block. It accepts the same values as `EuiTextColor`, including hex, `rgb` and `rgba` values, and links still get the color. To color only some text, use [Text color](/docs/components/text-color/).

<!-- eui-story id="display-euitext-euitext--with-color" label="EuiText color" height="48" -->

### Alignment

Set `textAlign` to align all the text in the block. To align only some text, use [Text align](/docs/components/text-align/). You can combine `textAlign` with `color`.

## API

<!-- eui-api definitions="EuiText:text/text" -->

## Related guidance

- [Text color](/docs/components/text-color/)
- [Text align](/docs/components/text-align/)
- [Title](/docs/components/title/)
