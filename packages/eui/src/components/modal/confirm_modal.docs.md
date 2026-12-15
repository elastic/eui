---
title: Confirm modal
description: 'Ask users to confirm a decision before an action runs.'
docs_path: confirm-modal
---

# Confirm modal

`EuiConfirmModal` asks the user to confirm a decision. It is a contextual wrapper around [`EuiModal`](/docs/components/modal/) that provides helpful props for filling in common modal pieces: the title, the body and the confirm and cancel buttons.

<!-- eui-story id="layout-euiconfirmmodal--basic" label="EuiConfirmModal" height="400" controls="buttonColor,confirmButtonDisabled,isLoading" -->

## Types

`EuiConfirmModal` covers a yes or no decision with a confirm and a cancel button. For anything else, use the [modal](/docs/components/modal/).

## Usage

Pass `title`, `onCancel`, `onConfirm`, `cancelButtonText` and `confirmButtonText`. Children are the body.

### Accessibility

:::{accessibility} Accessibility requirement
Set `aria-labelledby` and the same id in `titleProps` so screen readers announce the modal.
:::

### Destructive actions

By default, the confirm button color indicates a positive or neutral action. Set `buttonColor="danger"` to indicate a destructive action.

### Focus

`defaultFocusedButton` focuses the `confirm` or `cancel` button on open. It takes precedence over `initialFocus`.

:::{warning} Manually return focus when the trigger element is removed
If the trigger element is removed from the DOM before the modal closes, focus will be "lost" to the document body. In this case, manually return focus to an appropriate element using `focusTrapProps.returnFocus`.
:::

### Loading and disabling confirm button

`confirmButtonDisabled` and `isLoading` apply a disabled and a loading state to the confirm button. Use them to show that data is being fetched, or to wait for user input before enabling the confirm action.

The example below enables the confirm button after the user types `delete`.

<!-- eui-story id="layout-euiconfirmmodal--type-to-confirm" label="EuiConfirmModal nested" height="400" -->

### Other modal props

Other `EuiModal` props, such as `role`, `maxWidth`, `initialFocus` and `style`, also work.

## Guidelines

Use a confirm modal when the user might lose data, or before an action that is hard to undo. It should start with a question, give users enough information to make a decision, and restate the action in the button label.

Don't use it for messages. Use a toast for success messages. Error and warning messages often appear directly on the page.

### Confirming an action

A confirmation has a title, a body and calls to action.

**Title** (mandatory)

- Frame it as a question that gives context for the action. Don't use "Are you sure?".
- Focus the question on what matters to the user, and assume intent from them. For example, "Discard 7 changes?" instead of "Exit without saving?".
- Avoid text variables in the title, especially for things users can enter without a character limit, like object labels. For example, "Apply configuration changes?" instead of naming a long deployment.

**Body** (mandatory)

- Cause (optional): add the context if it is important to know.
- Consequences (mandatory): say what happens if users continue. If possible, list the objects that may be affected. Use one to two short sentences. Don't repeat the title.
- More information (optional): to anticipate questions, link to a relevant source such as the docs.

**Calls to action** (mandatory)

- The main action confirms the question in the title.
- If there is space and it is relevant, include the number of affected objects and their noun. For example, "Invite 3 users" instead of "Send invite".
- Always give a secondary action that lets users leave without acting.
- Not all choices are binary. Add a third action when it fits a common user need.
- Make each label explicit and not ambiguous with the other labels next to it.

### State the action in both the title and button text

Use the same action verb in the title and the confirm button. If the title is "Refresh this field?", the button text is "Refresh". Don't use a vague title like "Are you sure?" or the labels "Yes" and "No".

<!-- eui-do id="layout-euiconfirmmodal--refresh-field-list-confirmation" text="Use the same action verbs in the header and button text." height="232" -->

<!-- eui-dont id="layout-euiconfirmmodal--vague-refresh-confirmation" text="Don't use a vague header such as 'Are you sure?' or the button labels 'Yes' and 'No.'" height="260" -->

### Separate confirmations for single and bulk actions

Create separate confirmations for single and bulk actions. It avoids the awkwardness of "Delete 1 pipeline(s)" and improves readability.

For a single item, include the item name in the title if possible. Use single quotes around the name if it clarifies the meaning, like "Delete pipeline 'MyPipeline'?". For bulk actions, include the number of items, like "Delete 6 pipelines?".

<!-- eui-do id="layout-euiconfirmmodal--delete-single-pipeline" text="Asking users to delete a single item should include the item name in the title, if possible. Use single quotes around the name if it helps clarify meaning." height="212" -->

<!-- eui-do id="layout-euiconfirmmodal--delete-multiple-pipelines" text="For bulk actions, include the number of items in the title." height="212" -->

### Sometimes a title and buttons are enough

Omit the body if users understand the decision from the title and button text alone, such as "Remove index pattern?" when no data is lost. Don't write body text that only repeats the title.

<!-- eui-story id="layout-euiconfirmmodal--without-body" label="EuiConfirmModal without body" height="400" -->

<!-- eui-do id="layout-euiconfirmmodal--remove-index-pattern-without-body" text="Here the header and buttons are enough. The modal asks the user whether to remove an index pattern - data won't be lost." height="156" -->

<!-- eui-dont id="layout-euiconfirmmodal--remove-index-pattern-repeated-body" text="Don't write body text that simply repeats the title. It doesn't add value." height="212" -->

### Confirming a destructive action

Confirming a delete or remove action follows the same principles, with these additions:

- Make the main action clear about what is about to be deleted, with a clear noun and the danger color.
- Make the body unambiguous about what can't be recovered after the action.
- For important destructive actions, you can ask for an extra confirmation in the body. Use a generic word, like "delete", that users can copy easily and that reminds them what they are deleting.

## API

<!-- eui-api definitions="EuiConfirmModal:modal/confirm_modal" -->

## Related guidance

- [Modal](/docs/components/modal/)
