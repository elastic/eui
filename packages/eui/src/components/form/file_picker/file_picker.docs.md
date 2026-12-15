---
title: File picker
description: 'A styled file input that supports drag and drop as well as click to select.'
docs_path: file-picker
---

# File picker

`EuiFilePicker` is a styled `<input type="file">`. Users can drag and drop files or click to select them.

<!-- eui-story id="forms-euifilepicker--playground" label="EuiFilePicker" height="156" controls="display,initialPromptText,multiple" -->

## Usage

### Labels

Like other form elements, wrap it in `EuiFormRow` to apply a visible label. With no visible label, set `aria-label`.

<!-- eui-story id="forms-euifilepicker--with-label" label="EuiFilePicker with a label" height="176" -->

### Getting the files

`onChange` receives a [`FileList`](https://developer.mozilla.org/en-US/docs/Web/API/FileList) or `null`. Use `multiple` to allow more than one file. The example below lists the name and size of each selected file.

<!-- eui-story id="forms-euifilepicker--selected-file-list" label="EuiFilePicker file list" height="192" -->

### Keeping the selection

Use `files` to keep the displayed selection when the component unmounts and remounts, for example in a multi-step form. It only controls the file names shown in the prompt. Browsers don't let you set the files of an `<input type="file">`, so store the file data in your own state.

<!-- eui-story id="forms-euifilepicker--keep-selection" label="EuiFilePicker keeping the selection" height="196" -->

### Removing files programmatically

Clear the selection by calling `removeFiles()` on a `ref`, for example `filePickerRef.current.removeFiles()`. The example below calls it from a button.

<!-- eui-story id="forms-euifilepicker--remove-files" label="EuiFilePicker with remove button" height="212" -->

### Prompt and size

Use `initialPromptText` to set the prompt shown before files are chosen. Use `display="default"` for a smaller picker that matches other controls. The default is `large`. Use `compressed` for a shorter height.

## API

<!-- eui-api definitions="EuiFilePicker:form/file_picker/file_picker" -->

## Related guidance

- [Form rows](/docs/components/form-row/)
