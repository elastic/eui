---
title: Code
description: 'Inline code snippet with optional syntax highlighting, for use inside text.'
docs_path: code
---

# Code

`EuiCode` renders an inline code snippet that sits within or next to text.

<!-- eui-story id="editors-syntax-euicode--documentation" label="EuiCode" height="44" controls="language,transparentBackground" -->

## Types

### Inline

`EuiCode` makes inline code snippets that work within or next to bodies of text. For multi-line code, use [code block](/docs/components/code-block/).

## Usage

### Inside text

Use `EuiCode` in a paragraph, next to other text. It can also take a `language`, and `transparentBackground` removes its background. The example below shows it in context.

<!-- eui-story id="editors-syntax-euicode--documentation-in-text" label="EuiCode in text" height="88" -->

### Syntax highlighting

Set `language` to highlight syntax.

`EuiCode` and `EuiCodeBlock` support [all language syntaxes](https://prismjs.com/#supported-languages) available through the [`prismjs` library](https://prismjs.com/) and the [ES|QL syntax](https://www.elastic.co/guide/en/kibana/current/esql.html) provided by the [`prismjs-esql` plugin](https://github.com/elastic/prismjs-esql). Omit `language` to render formatted but non-highlighted code.

JSX code (often React) has distinct language syntaxes from the base JavaScript and TypeScript languages. For these instances, use `language="jsx"` or `language="tsx"`.

### Background

Set `transparentBackground` to make the background transparent.

## Guidelines

### Read-only code

:::{tip}
`EuiCode` and `EuiCodeBlock` are intended to render static lines or blocks of code in read-only contexts. If you need capabilities to edit, or want to print long code (for example, printing JSON from an API), install a version of Monaco. If you are building within the Kibana platform, you can use its [`CodeEditor`](https://github.com/elastic/kibana/tree/main/src/platform/packages/shared/shared-ux/code_editor/impl).
:::

## API

<!-- eui-api definitions="EuiCode:code/code" -->

## Related guidance

- [Code block](/docs/components/code-block/)
