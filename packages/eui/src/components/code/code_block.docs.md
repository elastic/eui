---
title: Code block
description: 'Multi-line code block with syntax highlighting, copy, line numbers, scrolling and virtualization.'
docs_path: code-block
---

# Code block

`EuiCodeBlock` renders multi-line code with configurable font and padding sizes.

<!-- eui-story id="editors-syntax-euicodeblock--documentation" label="EuiCodeBlock" height="124" controls="fontSize,isCopyable,lineNumbers,paddingSize" -->

## Types

`EuiCodeBlock` is for multi-line code. For short snippets inside text, use [code](/docs/components/code/).

## Usage

### Syntax highlighting

Set `language` to highlight syntax. Leave it out for formatted, non-highlighted code.

Languages come from `prismjs`, plus ES|QL through the `prismjs-esql` plugin. Use `language="jsx"` or `language="tsx"` for React code. They differ from `javascript` and `typescript`.

### Copying

Set `isCopyable` to let users copy the text.

### Scrolling and full screen

Set `overflowHeight` to scroll long content. It also adds a full screen mode.

Use `overflowHeight="100%"` to fill a parent, for example a flyout. The parent must also be `height: 100%`.

The example below scrolls after 150px.

<!-- eui-story id="editors-syntax-euicodeblock--documentation-scrolling" label="EuiCodeBlock scrolling" height="178" -->

### Whitespace

`whiteSpace` defaults to `pre-wrap`. Use `pre` to wrap only at line breaks in the content.

### Line numbers

Set `lineNumbers` to show line numbers. Pass an object for more options:

- `start`: number of the first line. Defaults to `1`.
- `highlight`: lines or ranges to highlight, as a comma-separated string, for example `"32, 34-37"`.
- `annotations`: object of line numbers and strings or React nodes. Shows an icon that opens a popover.

The example below uses all three options.

<!-- eui-story id="editors-syntax-euicodeblock--documentation-line-numbers" label="EuiCodeBlock line numbers" height="240" -->

### Large blocks

Set `isVirtualized` for large blocks, to render fewer rows. `overflowHeight` is required. `whiteSpace` is forced to `pre`.

## Guidelines

### Read-only code

`EuiCode` and `EuiCodeBlock` render static code in read-only contexts. For editing, or for long output such as API JSON, use a Monaco editor. In Kibana, use `CodeEditor`.

## API

<!-- eui-api definitions="EuiCodeBlock:code/code_block" -->

## Related guidance

- [Code](/docs/components/code/)
