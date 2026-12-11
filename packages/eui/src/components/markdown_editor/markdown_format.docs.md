---
title: Markdown format
description: 'Renders markdown content as read-only, styled EUI components.'
docs_path: markdown-format
---

# Markdown format

`EuiMarkdownFormat` renders markdown in a page. It is the read-only peer of `EuiMarkdownEditor` and supports the same plugins.

<!-- eui-story id="editors-syntax-euimarkdownformat--documentation" label="EuiMarkdownFormat" height="92" -->

## Usage

- Pass the markdown string as `children`.
- It uses Remark. Raw HTML output is swapped for EUI components: links become `EuiLink`, code blocks `EuiCodeBlock` and rules `EuiHorizontalRule`.
- Built-in plugins add emojis (`:smile:`), tooltips (`!{tooltip[anchor text](Tooltip content)}`) and checkboxes (`- [ ]`). Checkboxes are only interactive in `EuiMarkdownEditor`.
- It wraps content in `EuiText`. Set `textSize` and `color` to control the text.
- Add or change syntax with `parsingPluginList` and `processingPluginList`. See the [plugins guide](/docs/components/editors-and-syntax/markdown/plugins/).

## Guidelines

- Markdown often comes from untrusted users. By default only links starting with `https:`, `http:`, `mailto:` or `/` render. Other links stay as markdown source.
- Document-relative links, with no protocol or leading `/`, don't render by default. Allow them with the `allowDocumentRelative` option when configuring the default plugins.

## API

<!-- eui-api definitions="EuiMarkdownFormat:markdown_editor/markdown_format" -->

## Related guidance

- [Markdown editor](/docs/components/markdown-editor/)
- [Text](/docs/components/text/)
- [Markdown plugins](/docs/components/editors-and-syntax/markdown/plugins/)
