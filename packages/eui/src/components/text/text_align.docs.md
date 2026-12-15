---
title: Text align
description: 'Aligns text horizontally.'
docs_path: text-align
---

# Text align

`EuiTextAlign` aligns individual pieces of text. To align all text in a block, use the `textAlign` prop on `EuiText`.

<!-- eui-story id="display-euitext-euitextalign--basic" label="EuiTextAlign" height="44" controls="textAlign" -->

## Usage

### Alignment

Set `textAlign` to `left` (default), `center` or `right`.

There are two ways to align text. Wrap individual pieces of text in `EuiTextAlign`, which also works inside `EuiText`, or pass `textAlign` to `EuiText` to align all of its text.

### Wrapper or clone

By default, `EuiTextAlign` renders a wrapper element. Set `cloneElement` to apply the alignment to a single child element instead. The child cannot be raw text.

<!-- eui-story id="display-euitext-euitextalign--with-clone-element" label="EuiTextAlign clone element" height="44" -->

Set `component` to `div` (default), `span` or `p`. Inside `p`, pass only text.

## API

<!-- eui-api definitions="EuiTextAlign:text/text_align" -->

## Related guidance

- [Text](/docs/components/text/)
- [Text color](/docs/components/text-color/)
