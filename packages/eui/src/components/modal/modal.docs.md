---
title: Modal
description: 'Focus attention on a small amount of content and prompt for a decision.'
docs_path: modal
---

# Modal

A modal is best for focusing the user's attention on a **small** amount of content and prompting a decision, such as a confirmation. `EuiModal` temporarily interrupts the current task and blocks interaction with the content below it. It uses an `EuiOverlayMask` to obscure that content.

Each `EuiModal` needs a specific set of nested child components. You can omit some if needed, but don't change their order.

:::{tip} Modal vs flyout
If your modal content is complex or takes a long time to complete, consider using an [EuiFlyout](/docs/components/flyout/) instead.
:::

<!-- eui-story id="layout-euimodal-euimodal--basic" label="EuiModal" height="400" controls="maxWidth" -->

## Types

For a yes or no decision, use the [confirm modal](/docs/components/confirm-modal/). It fills in the title and buttons for you.

## Usage

### Structure

Nest `EuiModalHeader` (with `EuiModalHeaderTitle`), `EuiModalBody` and `EuiModalFooter` in this order. You can omit parts, but don't reorder them.

### Accessibility

:::{accessibility} Accessibility requirement
Use `aria-labelledby={modalTitleId}`, with the same id on `EuiModalHeaderTitle`, so screen readers announce the modal.
:::

Use `role="alertdialog"` for modals that confirm destructive actions or need immediate attention.

### Focus management

`EuiModal` manages focus for keyboard navigation and accessibility. This helps users who rely on screen readers or the keyboard. When a modal opens, it automatically:

1. Moves focus to the modal.
2. Traps focus inside the modal while it is open.
3. Returns focus to the trigger element when it closes.

Use `initialFocus` to pick the element that receives focus first.

<!-- eui-story id="layout-euimodal-euimodal--with-initial-focus" label="EuiModal initial focus" height="400" -->

#### Manual return focus control

Use `focusTrapProps.returnFocus` to customize where focus goes when the modal closes. Return `false` to prevent the default behavior, or `true` to use it.

<!-- eui-story id="layout-euimodal-euimodal--with-return-focus" label="EuiModal return focus" height="400" -->

```tsx
<EuiModal
  focusTrapProps={{
    returnFocus: (triggerElement) => {
      if (customElement.current) {
        customElement.current.focus();
        return false;
      }
      return true;
    },
  }}
/>
```

:::{warning} Manually return focus when the trigger element is removed
If the trigger element is removed from the DOM before the modal closes, focus will be "lost" to the document body. In this case, manually return focus to an appropriate element using `focusTrapProps.returnFocus`.
:::

### Configuring forms

The child components of `EuiModal` must be in a specific order, so you can only wrap the contents of `EuiModalBody` in a `<form>` element. Hook up the submit button in `EuiModalFooter` by setting its `form` prop to the `id` of the form. The example below shows this setup.

<!-- eui-story id="layout-euimodal-euimodal--with-form" label="EuiModal nested" height="400" -->

### Setting width

Modals start with a minimum width of 400px, just enough to display form rows. They grow to fit the contents until they reach `maxWidth`, which defaults to the medium breakpoint.

If the modal does not grow wide enough for your contents, pass a specific `style.width`. Modals always shrink to fit the window width.

<!-- eui-story id="layout-euimodal-euimodal--with-custom-width" label="EuiModal width" height="400" -->

### Closing

Clicking the mask does not close the modal unless `outsideClickCloses` is set.

<!-- eui-story id="layout-euimodal-euimodal--outside-click-closes" label="EuiModal outside click" height="400" -->

## Guidelines

A modal says "pay attention to me and nothing else." Keep it focused:

- **The header sets the context.** Keep it to one line, short and in sentence case, and say what the modal is about.
- **The body is for a single task.** The task should not need a lot of explanation or user interaction. The body scrolls when the content gets too tall, so keep the content short and to the point.
- **Buttons are right-aligned.** The primary action is a filled button and the secondary action is an empty (link) button. Use strong action verbs in the labels.

### Use a modal to focus on a single action

A modal can gather input needed to continue the current workflow. This works best for a short, focused task, like a save action where the meaning is clear and the content is simple. Use input modals sparingly, because they interrupt the user's workflow.

Modals aren't the best solution for multiple steps or complex user input. Use an in-page form, or a component that supports multiple steps, instead.

<!-- eui-do id="layout-euimodal-euimodal--save-dashboard-modal" text="A save action is a good use case for a modal. The meaning is clear and the content is simple." height="438" -->

<!-- eui-dont id="layout-euimodal-euimodal--multi-step-form-in-modal" text="Modals aren't the best design solution for multiple steps or complex user input. An in-page form is more appropriate." height="368" -->

### Open a modal on a user action

Let a user action, such as a button click, open a modal. Don't open a modal from a toolbar action, because users don't expect it.

### Avoid scrolling content

Modal content should fit in a single view. If your modal has a lot of detail or a long list of items, consider a different solution, such as a form or a table.

### Don't stack modals

Opening a modal on top of a modal might mean your workflow is too complex. Use a component that supports multiple steps, such as a form or steps.

### Use a modal to confirm an action

The most common use of modals is to confirm a user action. See the [confirm modal](/docs/components/confirm-modal/) for how to word and structure confirmations.

Confirmations aren't good for messages. Toasts are best for success messages because they are less disruptive. Error and warning messages often appear directly on the page.

<!-- eui-do id="layout-euimodal-euimodal--save-changes-confirmation" text="Use a modal for confirmation when the user might lose data. For the body text, use one to two short sentences that explain the consequences." height="240" -->

<!-- eui-dont id="layout-euimodal-euimodal--success-message-modal" text="Confirmations aren't good for messages. Toasts are best for success messages because they are less disruptive. Error and warning messages often appear directly on the page." height="212" -->

## API

<!-- eui-api definitions="EuiModal:modal/modal,EuiModalHeader:modal/modal_header,EuiModalHeaderTitle:modal/modal_header_title,EuiModalBody:modal/modal_body,EuiModalFooter:modal/modal_footer" -->

## Related guidance

- [Confirm modal](/docs/components/confirm-modal/)
- [Flyout](/docs/components/flyout/)
