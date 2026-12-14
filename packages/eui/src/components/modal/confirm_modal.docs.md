---
title: Confirm modal
description: 'Ask users to confirm a decision before an action runs.'
docs_path: confirm-modal
---

# Confirm modal

`EuiConfirmModal` is a wrapper around `EuiModal` that fills in the title, body and confirm and cancel buttons. Use it to ask users to confirm an action.

<!-- eui-story id="layout-euiconfirmmodal--documentation" label="EuiConfirmModal" height="400" controls="buttonColor,confirmButtonDisabled,isLoading" -->

## Types

`EuiConfirmModal` covers a yes or no decision with a confirm and a cancel button. For anything else, use the [modal](/docs/components/modal/).

## Usage

Pass `title`, `onCancel`, `onConfirm`, `cancelButtonText` and `confirmButtonText`. Children are the body.

### Accessibility

:::{accessibility} Accessibility requirement
Set `aria-labelledby` and the same id in `titleProps` so screen readers announce the modal.
:::

### Destructive actions

Set `buttonColor="danger"` for destructive actions.

### Focus

`defaultFocusedButton` focuses the `confirm` or `cancel` button on open.

:::{warning} Manually return focus when the trigger element is removed
If the trigger element is removed from the DOM before the modal closes, focus will be "lost" to the document body. In this case, manually return focus to an appropriate element using `focusTrapProps.returnFocus`.
:::

### Loading and disabled states

`confirmButtonDisabled` disables the confirm button, for example until the user types a word. `isLoading` shows a loading state on it.

The example below enables the confirm button after the user types `delete`.

<!-- eui-story id="layout-euiconfirmmodal--documentation-type-to-confirm" label="EuiConfirmModal nested" height="400" -->

Other `EuiModal` props, such as `role`, `maxWidth`, `initialFocus` and `style`, also work.

## Guidelines

### Title

Write the title as a question about the action. Avoid "Are you sure?". Use the same verb in the title and the confirm button, such as "Refresh field list?" and "Refresh".

Name the item in the title for a single action. Include the count for bulk actions. Avoid long or user-entered text in the title.

### Body

In the body, say what happens if users continue. Don't repeat the title. Omit the body if the title and buttons are enough.

State clearly what can't be recovered after a destructive action. Optionally ask users to type a word such as "delete".

### Buttons

Always give a cancel button. Make each button label explicit.

## API

<!-- eui-api definitions="EuiConfirmModal:modal/confirm_modal" -->

## Related guidance

- [Modal](/docs/components/modal/)
