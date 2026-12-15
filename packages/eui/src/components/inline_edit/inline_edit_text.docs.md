---
title: Inline edit text
description: 'Edit a single line of text in place, outside a form.'
docs_path: inline-edit-text
---

# Inline edit text

`EuiInlineEditText` updates a single line of text outside a form. In read mode the text shows inside a button. In edit mode it becomes a text field with save and cancel buttons.

<!-- eui-story id="forms-euiinlineedittext--playground" label="EuiInlineEditText" height="68" controls="isReadOnly,size,startWithEditOpen" -->

## Types

`EuiInlineEditText` displays and edits basic text. To display and edit titles and headings, use [inline edit title](/docs/components/inline-edit-title/).

## Usage

### Display and edit basic text

The component has two states. `readMode` shows the editable text inside a button. `editMode` shows a form control to update the text. Change `size` (`xs`, `s` or `m`) to change the font size in both modes.

### Controlled values

To control the text value, pass `value` to continually set the text. An `onChange` callback is required to receive the user input and update `value`. An `onCancel` callback is required to reset `value` to the previous read mode text.

<!-- eui-story id="forms-euiinlineedittext--controlled" label="EuiInlineEditText controlled" height="68" -->

### Saving edited text

Use `onSave` to get the value of the edited text when the user presses the save button. `onSave` does not fire if the user cancels the edit.

### Validating edited text

Validation states (`isLoading` and `isInvalid`) only display while the user is in edit mode.

Return a boolean from `onSave` to validate the text after the user presses Save. You can also return a promise that resolves to a boolean. Validation happens before the user returns to read mode.

Returning `false` keeps the user in edit mode, where you can show the validation state and messages. Returning `true` or nothing returns the user to read mode. The example validates the text on save, shows a loading state while it waits and shows errors in `formRowProps.error`.

<!-- eui-story id="forms-euiinlineedittext--validation" label="EuiInlineEditText validation" height="68" -->

### Placeholder instructions

`placeholder` displays in both read and edit mode whenever the value is empty. Use it to tell users what they are editing, for example "Add a description".

<!-- eui-story id="forms-euiinlineedittext--placeholder" label="EuiInlineEditText placeholder" height="68" -->

### Start in edit mode

Use `startWithEditOpen` to open in edit mode by default.

### Read only

Use `isReadOnly` to lock the component in read mode and display the text value. It does not affect the input in edit mode.

### Customizing read and edit modes

Customize read mode with `readModeProps`, which accepts any [`EuiButtonEmpty`](/docs/components/button-empty/) props, for example `color` and `iconSide`.

Customize edit mode with `editModeProps`. Its nested objects go to the child components of edit mode:

- `formRowProps` accepts any [`EuiFormRow`](/docs/components/form-row/) props, for example `helpText`.
- `inputProps` accepts any [`EuiFieldText`](/docs/components/field-text/) props, for example `prepend`.
- `saveButtonProps` accepts any [`EuiButtonIcon`](/docs/components/button-icon/) props.
- `cancelButtonProps` accepts any [`EuiButtonIcon`](/docs/components/button-icon/) props, for example `display`.

The example below customizes read mode and edit mode. Click the text to see edit mode.

<!-- eui-story id="forms-euiinlineedittext--customized-modes" label="EuiInlineEditText custom modes" height="68" -->

## Guidelines

### Labels

`inputAriaLabel` is required. The input has no visible label, so it needs an accessible name that says what the user edits.

## API

<!-- eui-api definitions="EuiInlineEditText:inline_edit/inline_edit_text" -->

## Related guidance

- [Inline edit title](/docs/components/inline-edit-title/)
- [Field text](/docs/components/field-text/)
- [Form row](/docs/components/form-row/)
- [Button empty](/docs/components/button-empty/)
- [Button icon](/docs/components/button-icon/)
