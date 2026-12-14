---
title: File picker
description: 'A styled file input that supports drag and drop as well as click to select.'
docs_path: file-picker
---

# File picker

`EuiFilePicker` is a styled `<input type="file">`. Users can drag and drop files or click to select them.

<!-- eui-story id="forms-euifilepicker--documentation" label="EuiFilePicker" height="156" controls="display,initialPromptText,multiple" -->

## Usage

### Labels

Wrap it in `EuiFormRow` for a visible label. With no visible label, set `aria-label`.

### Selection

`onChange` receives a [`FileList`](https://developer.mozilla.org/en-US/docs/Web/API/FileList) or `null`. Use `multiple` to allow more than one file.

Use `files` to keep the selection when the component unmounts and remounts, for example in a multi-step form. Clear the selection with `removeFiles()` on a `ref`. The example below calls it from a button.

<!-- eui-story id="forms-euifilepicker--documentation-remove-files" label="EuiFilePicker with remove button" height="212" -->

### Prompt and size

Use `initialPromptText` to set the prompt shown before files are chosen. Use `display="default"` for a smaller picker. The default is `large`.

## API

<!-- eui-api definitions="EuiFilePicker:form/file_picker/file_picker" -->

## Related guidance

- [Form rows](/docs/components/form-row/)
