---
title: Confirm modal
description: 'Ask users to confirm a decision before an action runs.'
docs_path: confirm-modal
---

# Confirm modal

`EuiConfirmModal` is a wrapper around `EuiModal` that fills in the title, body and confirm and cancel buttons. Use it to ask users to confirm an action.

<!-- eui-story id="layout-euiconfirmmodal--documentation" label="EuiConfirmModal" height="400" -->

## Usage

- Pass `title`, `onCancel`, `onConfirm`, `cancelButtonText` and `confirmButtonText`. Children are the body.
- Set `aria-labelledby` and the same id in `titleProps` so screen readers announce the modal.
- Set `buttonColor="danger"` for destructive actions.
- `defaultFocusedButton` focuses the `confirm` or `cancel` button on open.
- `confirmButtonDisabled` disables the confirm button, for example until the user types a word. `isLoading` shows a loading state on it.
- It accepts `EuiModal` props such as `role`, `maxWidth`, `initialFocus` and `style`.

## Guidelines

- Write the title as a question about the action. Avoid "Are you sure?".
- Use the same verb in the title and the confirm button: "Refresh field list?" and "Refresh".
- In the body, say what happens if users continue. Don't repeat the title. Omit the body if the title and buttons are enough.
- Avoid long or user-entered text in the title.
- Name the item in the title for a single action. Include the count for bulk actions.
- State clearly what can't be recovered after a destructive action. Optionally ask users to type a word such as "delete".
- Always give a cancel button. Make each button label explicit.

## API

<!-- eui-api definitions="EuiConfirmModal:modal/confirm_modal" -->

## Related guidance

- [Modal](/docs/components/modal/)
