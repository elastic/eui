---
title: Inline edit text
description: 'Edit a single line of text in place, outside a form.'
docs_path: inline-edit-text
---

# Inline edit text

`EuiInlineEditText` updates a single line of text outside a form. In read mode the text shows inside a button. In edit mode it becomes a text field with save and cancel buttons.

<!-- eui-story id="forms-euiinlineedittext--documentation" label="EuiInlineEditText" height="68" -->

## Usage

- `inputAriaLabel` is required. The input has no visible label.
- Change `size` to set the font size in both modes.
- `onSave` gets the edited value when the user saves. It does not fire on cancel.
- Return `false` from `onSave`, or a promise that resolves to `false`, to stay in edit mode. Return `true` or nothing to go back to read mode.
- `isLoading` and `isInvalid` only show in edit mode.
- For a controlled value, pass `value`, `onChange` and `onCancel`. `onCancel` resets `value` to the previous text.
- `placeholder` shows in both modes when the value is empty.
- `startWithEditOpen` starts in edit mode.
- `isReadOnly` locks the component in read mode.

## Guidelines

- Customize read mode with `readModeProps` (`EuiButtonEmpty` props).
- Customize edit mode with `editModeProps`:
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
