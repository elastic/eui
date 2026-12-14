---
title: Inline edit title
description: 'Edit a heading or title in place, outside a form.'
docs_path: inline-edit-title
---

# Inline edit title

`EuiInlineEditTitle` updates a title outside a form. In read mode the title shows inside a button. In edit mode it becomes a text field with save and cancel buttons.

<!-- eui-story id="forms-euiinlineedittitle--documentation" label="EuiInlineEditTitle" height="68" controls="heading,isReadOnly,size,startWithEditOpen" -->

## Usage

### Labels

`heading` is required and sets the heading level in read mode. `inputAriaLabel` is required. The input has no visible label.

### Saving

`onSave` gets the edited value when the user saves. It does not fire on cancel.

Return `false` from `onSave`, or a promise that resolves to `false`, to stay in edit mode. Return `true` or nothing to go back to read mode.

The example below shows an error, then a loading state, while the value saves.

<!-- eui-story id="forms-euiinlineedittitle--documentation-validation" label="EuiInlineEditTitle validation" height="68" -->

### Controlled value

For a controlled value, pass `value`, `onChange` and `onCancel`.

### Edit state

`startWithEditOpen` starts in edit mode. `isReadOnly` locks the component in read mode. `isLoading` and `isInvalid` only show in edit mode.

`placeholder` shows in both modes when the value is empty.

### Customizing parts

Customize read mode with `readModeProps` and edit mode with `editModeProps`. They take the same nested props as [Inline edit text](/docs/components/inline-edit-text/).

## Guidelines

### Heading and size

`heading` sets the document structure. `size` sets the look. Use `span` for text that should look like a title but is not a heading.

## API

<!-- eui-api definitions="EuiInlineEditTitle:inline_edit/inline_edit_title" -->

## Related guidance

- [Inline edit text](/docs/components/inline-edit-text/)
- [Title](/docs/components/title/)
