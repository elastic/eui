---
title: Modal
description: 'Focus attention on a small amount of content and prompt for a decision.'
docs_path: modal
---

# Modal

`EuiModal` interrupts the current task and blocks the content below it with an overlay mask. Use it for a short, focused task or a decision. For complex or long tasks, use a flyout.

<!-- eui-story id="layout-euimodal-euimodal--documentation" label="EuiModal" height="400" controls="maxWidth" -->

## Types

For a yes or no decision, use the [confirm modal](/docs/components/confirm-modal/). It fills in the title and buttons for you.

## Usage

### Structure

Nest `EuiModalHeader` (with `EuiModalHeaderTitle`), `EuiModalBody` and `EuiModalFooter` in this order. You can omit parts, but don't reorder them.

### Accessibility

Set `aria-labelledby` to the id of `EuiModalHeaderTitle` so screen readers announce the modal. Use `role="alertdialog"` for modals that confirm destructive actions or need immediate attention.

### Focus

Focus moves into the modal on open, stays trapped, and returns to the trigger on close. Use `initialFocus` to pick the first focused element.

If the trigger is removed before the modal closes, return focus yourself with `focusTrapProps.returnFocus`.

### Forms

For a form, wrap only the content of `EuiModalBody` in `<form>`. Set the `form` prop of the submit button in `EuiModalFooter` to the form `id`.

### Size

The minimum width is 400px. The modal grows to `maxWidth` (the medium breakpoint by default). Set `style.width` for more room. It still shrinks to fit the window.

### Closing

Clicking the mask does not close the modal unless `outsideClickCloses` is set.

## Guidelines

### Triggers

Open a modal from a user action such as a button click, not from a toolbar action. Don't stack modals.

### Content

Keep the title to one line, in sentence case. Keep the content short. The body scrolls when it is too tall, so avoid that.

Don't use a modal for multi-step flows or complex input. Use an in-page form or steps.

### Feedback

Don't use a modal for success messages. Use a toast.

### Actions

Put the primary action last, as a filled button. Make the secondary action an empty button. Use strong action verbs in button labels.

## API

<!-- eui-api definitions="EuiModal:modal/modal,EuiModalHeader:modal/modal_header,EuiModalHeaderTitle:modal/modal_header_title,EuiModalBody:modal/modal_body,EuiModalFooter:modal/modal_footer" -->

## Related guidance

- [Confirm modal](/docs/components/confirm-modal/)
- [Flyout](/docs/components/flyout/)
