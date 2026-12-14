---
title: Inline edit text
description: 'Edit a single line of text in place, outside a form.'
docs_path: inline-edit-text
---

# Inline edit text

`EuiInlineEditText` updates a single line of text outside a form. In read mode the text shows inside a button. In edit mode it becomes a text field with save and cancel buttons.

<!-- eui-story id="forms-euiinlineedittext--documentation" label="EuiInlineEditText" height="68" controls="isReadOnly,size,startWithEditOpen" -->

## Usage

### Labels

`inputAriaLabel` is required. The input has no visible label.

### Saving

`onSave` gets the edited value when the user saves. It does not fire on cancel.

Return `false` from `onSave`, or a promise that resolves to `false`, to stay in edit mode. Return `true` or nothing to go back to read mode. The example below validates the text on save and shows the error in `formRowProps.error`.

<!-- eui-story id="forms-euiinlineedittext--documentation-validation" label="EuiInlineEditText validation" height="68" -->

### Controlled value

For a controlled value, pass `value`, `onChange` and `onCancel`. `onCancel` resets `value` to the previous text.

<!-- eui-story id="forms-euiinlineedittext--documentation-controlled" label="EuiInlineEditText controlled" height="68" -->

### Edit state

`startWithEditOpen` starts in edit mode. `isReadOnly` locks the component in read mode. `isLoading` and `isInvalid` only show in edit mode.

`placeholder` shows in both modes when the value is empty.

### Customizing parts

Customize read mode with `readModeProps`, which takes `EuiButtonEmpty` props. Customize edit mode with `editModeProps`:

- `formRowProps` goes to `EuiFormRow`.
- `inputProps` goes to `EuiFieldText`.
- `saveButtonProps` and `cancelButtonProps` go to `EuiButtonIcon`.

## API

<!-- eui-api definitions="EuiInlineEditText:inline_edit/inline_edit_text" -->

## Related guidance

- [Inline edit title](/docs/components/inline-edit-title/)
- [Field text](/docs/components/field-text/)
- [Form row](/docs/components/form-row/)
- [Button empty](/docs/components/button-empty/)
- [Button icon](/docs/components/button-icon/)
