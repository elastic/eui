---
title: Markdown format
description: 'Renders markdown content as read-only, styled EUI components.'
docs_path: markdown-format
---

# Markdown format

`EuiMarkdownFormat` renders markdown as read-only, styled EUI components. It is the read-only peer of `EuiMarkdownEditor` and supports the same plugins.

<!-- eui-story id="editors-syntax-euimarkdownformat--documentation" label="EuiMarkdownFormat" height="92" controls="color,textSize" -->

## Usage

Pass the markdown string as `children`. The component wraps the content in `EuiText`, so set `textSize` and `color` to style the text.

### Output

It uses Remark to parse markdown. Raw HTML output is swapped for EUI components: links become `EuiLink`, code blocks become `EuiCodeBlock` and rules become `EuiHorizontalRule`.

### Built-in plugins

The default plugins add emojis (`:smile:`), tooltips (`!{tooltip[anchor text](Tooltip content)}`) and checkboxes (`- [ ]`). Checkboxes are only interactive in `EuiMarkdownEditor`.

To add or change syntax, use `parsingPluginList` and `processingPluginList`. See the [plugins guide](/docs/patterns/markdown-plugins/).

## Guidelines

### Untrusted content

Markdown often comes from untrusted users. By default only links starting with `https:`, `http:`, `mailto:` or `/` render. Other links stay as markdown source. The example below shows both cases.

<!-- eui-story id="editors-syntax-euimarkdownformat--documentation-links" label="EuiMarkdownFormat nested" height="244" -->

Document-relative links, with no protocol or leading `/`, don't render by default. To allow them, set the `allowDocumentRelative` option when configuring the default plugins.

## API

<!-- eui-api definitions="EuiMarkdownFormat:markdown_editor/markdown_format" -->

## Related guidance

- [Markdown editor](/docs/components/markdown-editor/)
- [Text](/docs/components/text/)
- [Markdown plugins](/docs/patterns/markdown-plugins/)
