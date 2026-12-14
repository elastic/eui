---
title: Code
description: 'Inline code snippet with optional syntax highlighting, for use inside text.'
docs_path: code
---

# Code

`EuiCode` renders an inline code snippet that sits within or next to text.

<!-- eui-story id="editors-syntax-euicode--documentation" label="EuiCode" height="44" controls="language,transparentBackground" -->

## Types

`EuiCode` is for short code inside text. For multi-line code, use [code block](/docs/components/code-block/).

## Usage

### Inside text

Use `EuiCode` in a paragraph, next to other text. The example below shows it in context.

<!-- eui-story id="editors-syntax-euicode--documentation-in-text" label="EuiCode in text" height="88" -->

### Syntax highlighting

Set `language` to highlight syntax. Leave it out for formatted, non-highlighted code.

Languages come from `prismjs`, plus ES|QL through the `prismjs-esql` plugin. Use `language="jsx"` or `language="tsx"` for React code. They differ from `javascript` and `typescript`.

### Background

Set `transparentBackground` to remove the background.

## Guidelines

### Read-only code

:::{tip}
`EuiCode` and `EuiCodeBlock` are intended to render static code in read-only contexts. If you need to edit, or want to print long code such as API JSON, use a Monaco editor. In Kibana, use `CodeEditor`.
:::

## API

<!-- eui-api definitions="EuiCode:code/code" -->

## Related guidance

- [Code block](/docs/components/code-block/)
