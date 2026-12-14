---
title: Markdown editor
description: 'A markdown authoring field with a toolbar, a text area and a rendered preview.'
docs_path: markdown-editor
---

# Markdown editor

`EuiMarkdownEditor` is for writing technical content in markdown: text, code and images. It has a toolbar, a text area and an optional drop zone for files. A preview mode renders the content with `EuiMarkdownFormat`.

<!-- eui-story id="editors-syntax-euimarkdowneditor--documentation" label="EuiMarkdownEditor" height="370" controls="height" -->

## Types

To show markdown without editing it, use [markdown format](/docs/components/markdown-format/). The editor's preview uses it too.

## Usage

### Labels

Set `aria-label` or `aria-labelledby`.

### Plugins

Default plugins add emojis, to-do lists and tooltips. Configure or remove them with the plugin props. See the [plugins guide](/docs/patterns/markdown-plugins/).

### Parsing and errors

Pass `onParse` to get the parsed AST and messages. Pass syntax problems to `errors`. The example below passes the messages from `onParse` to `errors`. An empty tooltip is a syntax error.

<!-- eui-story id="editors-syntax-euimarkdowneditor--documentation-errors" label="EuiMarkdownEditor nested" height="319" -->

### Dropped files

Use `dropHandlers` to accept dropped files. Each handler lists `supportedFiles`, and turns an item into markdown in `getFormattingForItem`.

### View mode

Set `initialViewMode` to start in the editing or viewing mode.

### Toolbar

Add custom toolbar content, such as a button, with `toolbarProps.right`.

### Height

Set `height` in pixels, or to `"full"` to fill the container. `maxHeight` has no effect with `"full"`.

`autoExpandPreview` is `true` by default. The preview grows to fit its content and avoids a scrollbar.

## Guidelines

Set `readOnly` while an async submit runs, such as when sending a comment. This tells users the content can't change.

`errors` are short-lived feedback while editing. They don't replace form validation. Use `EuiFormRow` or `EuiFormErrorText` for lasting errors, and link them with `aria-describedby`.

## API

<!-- eui-api definitions="EuiMarkdownEditor:markdown_editor/markdown_editor" -->

## Related guidance

- [Markdown format](/docs/components/markdown-format/)
- [Comment list](/docs/components/comment-list/)
- [Markdown plugins](/docs/patterns/markdown-plugins/)
