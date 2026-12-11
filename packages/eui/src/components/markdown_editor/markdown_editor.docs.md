---
title: Markdown editor
description: 'A markdown authoring field with a toolbar, a text area and a rendered preview.'
docs_path: markdown-editor
---

# Markdown editor

`EuiMarkdownEditor` is for writing technical content in markdown: text, code and images. It has a toolbar, a text area and an optional drop zone for files. A preview mode renders the content with `EuiMarkdownFormat`.

<!-- eui-story id="editors-syntax-euimarkdowneditor--documentation" label="EuiMarkdownEditor" height="370" -->

## Usage

- Set `aria-label` or `aria-labelledby`.
- Default plugins add emojis, to-do lists and tooltips. Configure or remove them with the plugin props. See the [plugins guide](/docs/components/editors-and-syntax/markdown/plugins/).
- Pass `onParse` to get the parsed AST and messages. Pass syntax problems to `errors`.
- Use `dropHandlers` to accept dropped files. Each handler lists `supportedFiles`, and turns an item into markdown in `getFormattingForItem`.
- Set `initialViewMode` to start in the editing or viewing mode.
- Add custom toolbar content, such as a button, with `toolbarProps.right`.
- Use `height` in pixels, or `"full"` to fill the container. `maxHeight` has no effect with `"full"`.
- `autoExpandPreview` is `true` by default. The preview grows to fit its content and avoids a scrollbar.

## Guidelines

- Set `readOnly` while an async submit runs, such as when sending a comment, so users know the content can't change.
- `errors` are short-lived feedback while editing. They don't replace form validation. Use `EuiFormRow` or `EuiFormErrorText` for lasting errors, and link them with `aria-describedby`.

## API

<!-- eui-api definitions="EuiMarkdownEditor:markdown_editor/markdown_editor" -->

## Related guidance

- [Markdown format](/docs/components/markdown-format/)
- [Comment list](/docs/components/comment-list/)
- [Markdown plugins](/docs/components/editors-and-syntax/markdown/plugins/)
