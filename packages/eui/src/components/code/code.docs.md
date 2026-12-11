---
title: Code
description: 'Inline code snippet with optional syntax highlighting, for use inside text.'
docs_path: code
---

# Code

`EuiCode` renders an inline code snippet that sits within or next to text.

<!-- eui-story id="editors-syntax-euicode--documentation" label="EuiCode" height="44" -->

## Usage

- Set `language` to highlight syntax. Leave it out for formatted, non-highlighted code.
- Languages come from `prismjs`, plus ES|QL through the `prismjs-esql` plugin.
- Use `language="jsx"` or `language="tsx"` for React code. They differ from `javascript` and `typescript`.
- Set `transparentBackground` to remove the background.

## Guidelines

- `EuiCode` and `EuiCodeBlock` render static code in read-only contexts.
- For editing, or for long output such as API JSON, use a Monaco editor. In Kibana, use `CodeEditor`.
- For multi-line code, use `EuiCodeBlock`.

## API

<!-- eui-api definitions="EuiCode:code/code" -->

## Related guidance

- [Code block](/docs/components/code-block/)
