---
title: Markdown editor
description: 'A markdown authoring field with a toolbar, a text area and a rendered preview.'
docs_path: markdown-editor
---

# Markdown editor

`EuiMarkdownEditor` provides a markdown authoring experience. It has a toolbar, a text area and a drop zone that accepts files, if configured to do so.

There are two modes: a text area that keeps track of the cursor position, and a rendered preview powered by [markdown format](/docs/components/markdown-format/). State is kept between the two modes, so changes made in the preview, like toggling a checkbox, reach the text area and the other way around.

<!-- eui-story id="editors-syntax-euimarkdowneditor--basic" label="EuiMarkdownEditor" height="370" controls="height" -->

## Types

To show markdown without editing it, use [markdown format](/docs/components/markdown-format/). The editor's preview uses it too.

## Usage

### Base editor

Use the base editor to produce technical content in markdown, which can contain text, code and images. Set `aria-label` or `aria-labelledby` to label it.

Besides standard markdown, the base editor comes with default plugins that add emojis, to-do lists and tooltips. Configure or remove them with the plugin props. See the [plugins guide](/docs/patterns/markdown-plugins/).

### View mode

Set `initialViewMode` to start in the editing or viewing mode.

<!-- eui-story id="editors-syntax-euimarkdowneditor--initial-view-mode" label="EuiMarkdownEditor view mode" height="319" controls="initialViewMode" -->

### Read-only

Set `readOnly` to stop editing. Use it during async submit events, such as when submitting a [comment](/docs/components/comment-list/). It tells users the content can't change while it is being submitted.

<!-- eui-story id="editors-syntax-euimarkdowneditor--read-only" label="EuiMarkdownEditor nested" height="365" controls="readOnly" -->

### Error handling and feedback

Pass `onParse` to get the parsed AST and messages. Pass an array of syntax errors to `errors` when the markdown is malformed. The example below passes the messages from `onParse` to `errors`. An empty tooltip is a syntax error.

<!-- eui-story id="editors-syntax-euimarkdowneditor--parse-errors" label="EuiMarkdownEditor nested" height="365" -->

These errors are meant to be ephemeral and part of the editing experience. They are not a substitute for [form validation](/docs/components/form/). For lasting error feedback, use [`EuiFormRow`](/docs/components/form-row/) or `EuiFormErrorText` and link it with `aria-describedby`.

### Dropped files

Use `dropHandlers` to accept dropped files. Each handler lists `supportedFiles`, says which item types it `accepts`, and turns an item into markdown in `getFormattingForItem`. That function can be async, for example while the file uploads.

<!-- eui-story id="editors-syntax-euimarkdowneditor--dropped-images" label="EuiMarkdownEditor dropped images" height="319" -->

### Height

Set `height` in pixels, or to `"full"` so the editor fills the height of its container. With `"full"`, the container needs a height.

`autoExpandPreview` is `true` by default. The preview height adjusts to fit all the content and avoids a scrollbar. Set it to `false` to keep the preview at `height`.

Set `maxHeight` to cap the editor and preview area. It has no effect when `height` is `"full"`.

### Toolbar

Pass `toolbarProps` to customize the toolbar. `toolbarProps.right` renders custom content, like a button, in the right slot. It replaces the default preview and editor toggle.

<!-- eui-story id="editors-syntax-euimarkdowneditor--custom-toolbar" label="EuiMarkdownEditor nested" height="365" -->

## API

<!-- eui-api definitions="EuiMarkdownEditor:markdown_editor/markdown_editor" -->

## Related guidance

- [Markdown format](/docs/components/markdown-format/)
- [Comment list](/docs/components/comment-list/)
- [Markdown plugins](/docs/patterns/markdown-plugins/)
