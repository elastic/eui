---
title: Markdown format
description: 'Renders markdown content as read-only, styled EUI components.'
docs_path: markdown-format
---

# Markdown format

`EuiMarkdownFormat` is a read-only way to render markdown content in a page. It is a peer component to [markdown editor](/docs/components/markdown-editor/) and can be modified by additional [markdown plugins](/docs/patterns/markdown-plugins/).

<!-- eui-story id="editors-syntax-euimarkdownformat--documentation" label="EuiMarkdownFormat" height="92" controls="color,textSize" -->

## Usage

Pass the markdown string as `children`.

### Built-in plugins

`EuiMarkdownFormat` uses Remark by default. The translation layer swaps raw HTML output for EUI equivalents: links become `EuiLink`, code blocks become `EuiCodeBlock` and horizontal rules become `EuiHorizontalRule`.

Beyond Remark's base syntax, these abilities are bundled by default:

- Emojis, like `:smile:`.
- Tooltips, with `!{tooltip[anchor text](Tooltip content)}`.
- Checkboxes, with `- [ ]` and `- [x]`. They are only interactive in `EuiMarkdownEditor`.

To add or change syntax, use `parsingPluginList` and `processingPluginList`. See the [plugins guide](/docs/patterns/markdown-plugins/).

<!-- eui-story id="editors-syntax-euimarkdownformat--documentation-plugins" label="EuiMarkdownFormat nested" height="220" -->

### Text sizing and coloring

`EuiMarkdownFormat` uses `EuiText` as a wrapper to handle the CSS styling of the rendered HTML. Control the text size and color with `textSize` and `color`. Set `textSize` to `relative` to base the `font-size` on the value of a parent container.

## Guidelines

### Link validation for security

Markdown often comes from untrusted sources, like user generated content. To help with security issues, only links that begin with `https:`, `http:`, `mailto:` or `/` render. Other link protocols, like `ftp:`, stay as their markdown source.

<!-- eui-story id="editors-syntax-euimarkdownformat--documentation-links" label="EuiMarkdownFormat nested" height="244" -->

Document-relative links, which have no protocol and no leading `/`, don't render by default. Examples are `[page](editor)` and `[page](../../page-template)`. To allow them and keep the protocol restriction, set the `allowDocumentRelative` option when configuring the default plugins.

## API

<!-- eui-api definitions="EuiMarkdownFormat:markdown_editor/markdown_format" -->

## Related guidance

- [Markdown editor](/docs/components/markdown-editor/)
- [Text](/docs/components/text/)
- [Markdown plugins](/docs/patterns/markdown-plugins/)
