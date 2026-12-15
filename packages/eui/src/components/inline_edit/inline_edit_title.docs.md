---
title: Inline edit title
description: 'Edit a heading or title in place, outside a form.'
docs_path: inline-edit-title
---

# Inline edit title

`EuiInlineEditTitle` updates a title outside a form. In read mode the title shows inside a button. In edit mode it becomes a text field with save and cancel buttons.

<!-- eui-story id="forms-euiinlineedittitle--playground" label="EuiInlineEditTitle" height="68" controls="heading,isReadOnly,size,startWithEditOpen" -->

## Usage

### Display and edit headings and titles

`heading` is required and sets the heading level in read mode. `size` changes the font size in both read mode and edit mode.

### Labels

`inputAriaLabel` is required. The input has no visible label, so this label is what assistive technology announces.

### Controlled values

For a controlled value, pass `value` to continually set the text. `onChange` is required to receive and update `value` from user input. `onCancel` is required to reset `value` to the previous read mode text. See the controlled example on [Inline edit text](/docs/components/inline-edit-text/).

### Saving edited text

Use `onSave` to get the value of the edited text when the user presses the save button. `onSave` does not fire if the user cancels the edit.

### Validating edited text

`isLoading` and `isInvalid` only display while the user is in edit mode.

Return a boolean from `onSave` to validate the text after the user presses save. You can also return a boolean from a promise. Validation happens before the user returns to read mode.

Return `false` to keep the user in edit mode, where you can show validation state and messages. Return `true` or nothing to return the user to read mode.

The example shows an error when the title is empty, then a loading state while the value saves.

<!-- eui-story id="forms-euiinlineedittitle--validation" label="EuiInlineEditTitle validation" height="68" -->

### Setting placeholder instructions

`placeholder` shows in both read mode and edit mode whenever the value is empty. Use it to tell users what they are editing, for example "Set your username".

<!-- eui-story id="forms-euiinlineedittitle--with-placeholder" label="EuiInlineEditTitle placeholder" height="68" -->

### Start in edit mode

Use `startWithEditOpen` to open the component in edit mode.

### Read only

Use `isReadOnly` to lock the component in read mode and show the text value. It does not affect the input in edit mode.

### Customizing read and edit modes

Customize read mode with `readModeProps`, which takes [Button empty](/docs/components/button-empty/) props.

Customize edit mode with `editModeProps`. It holds nested objects that go to the child components of edit mode:

- `formRowProps` goes to [Form row](/docs/components/form-row/).
- `inputProps` goes to [Field text](/docs/components/field-text/).
- `saveButtonProps` and `cancelButtonProps` go to [Button icon](/docs/components/button-icon/).

<!-- eui-story id="forms-euiinlineedittitle--custom-modes" label="EuiInlineEditTitle custom modes" height="68" -->

## Guidelines

### Heading and size

`heading` sets the document structure. `size` sets the look. Use `span` for text that should look like a title but is not a heading.

## API

<!-- eui-api definitions="EuiInlineEditTitle:inline_edit/inline_edit_title" -->

## Related guidance

- [Inline edit text](/docs/components/inline-edit-text/)
- [Title](/docs/components/title/)
- [Form row](/docs/components/form-row/)
- [Field text](/docs/components/field-text/)
- [Button empty](/docs/components/button-empty/)
- [Button icon](/docs/components/button-icon/)
