---
title: Code block
description: 'Multi-line code block with syntax highlighting, copy, line numbers, scrolling and virtualization.'
docs_path: code-block
---

# Code block

`EuiCodeBlock` renders multi-line code with configurable font and padding sizes.

<!-- eui-story id="editors-syntax-euicodeblock--basic" label="EuiCodeBlock" height="124" controls="fontSize,isCopyable,lineNumbers,paddingSize" -->

## Types

### Code block

`EuiCodeBlock` creates multi-line code blocks with configurable `fontSize` and `paddingSize`. Use `transparentBackground` with `paddingSize="none"` for a block without its own surface. For short snippets inside text, use [code](/docs/components/code/).

<!-- eui-story id="editors-syntax-euicodeblock--transparent-background" label="EuiCodeBlock transparent background" height="76" -->

## Usage

### Syntax highlighting

Set `language` to highlight syntax.

`EuiCode` and `EuiCodeBlock` support [all language syntaxes](https://prismjs.com/#supported-languages) available through the [`prismjs` library](https://prismjs.com/) and the [ES|QL syntax](https://www.elastic.co/guide/en/kibana/current/esql.html) provided by the [`prismjs-esql` plugin](https://github.com/elastic/prismjs-esql). Omit `language` to render formatted but non-highlighted code.

JSX code (often React) has distinct language syntaxes from the base JavaScript and TypeScript languages. For these instances, use `language="jsx"` or `language="tsx"`.

### Copying

Set `isCopyable` to let users copy the text content of the code block.

### Scrolling

For long content, set `overflowHeight`. The block scrolls if the text exceeds that height, and users can view the code in full screen mode. The example below scrolls after 150px.

<!-- eui-story id="editors-syntax-euicodeblock--scrolling" label="EuiCodeBlock scrolling" height="178" -->

### Fill vertical space

In places like [flyouts](/docs/components/flyout/), use `overflowHeight="100%"` to stretch the code block to fill the space. Make sure its parent container is also `height: 100%`.

<!-- eui-story id="editors-syntax-euicodeblock--fill-vertical-space" label="EuiCodeBlock fill vertical space" height="228" -->

### Wrapping

By default, `whiteSpace` is `pre-wrap`, which makes the text wrap when needed. Set `whiteSpace="pre"` to keep all whitespace as is. The text then wraps only where the content has line breaks.

<!-- eui-story id="editors-syntax-euicodeblock--wrapping" label="EuiCodeBlock wrapping" height="92" controls="whiteSpace" -->

### Line numbers

Set `lineNumbers` to show line numbers. Pass an object for more options:

- `start`: number of the first line. Defaults to `1`.
- `highlight`: visually highlights lines (for example `"3"`) or ranges of lines (for example `"5-10"`). Accepts a comma-separated string of lines or line ranges.
- `annotations`: shows an informational icon next to certain line numbers, which gives more context in a popover. Pass an object of line numbers with matching annotations (strings or React nodes).

The example below uses all three options.

<!-- eui-story id="editors-syntax-euicodeblock--line-numbers" label="EuiCodeBlock line numbers" height="240" -->

### Code block virtualization

For large blocks of code, add `isVirtualized` to reduce the number of rendered rows and improve load times. When using virtualization:

- `overflowHeight` is required.
- `whiteSpace` is enforced as `pre` and cannot be set to `pre-wrap`.

<!-- eui-story id="editors-syntax-euicodeblock--virtualized" label="EuiCodeBlock virtualized" height="228" -->

## Guidelines

### Read-only code

:::{tip}
`EuiCode` and `EuiCodeBlock` are intended to render static lines or blocks of code in read-only contexts. If you need capabilities to edit, or want to print long code (for example, printing JSON from an API), install a version of Monaco. If you are building within the Kibana platform, you can use its [`CodeEditor`](https://github.com/elastic/kibana/tree/main/src/platform/packages/shared/shared-ux/code_editor/impl).
:::

## API

<!-- eui-api definitions="EuiCodeBlock:code/code_block" -->

## Related guidance

- [Code](/docs/components/code/)
