---
title: Toast
description: 'A short message about a live action, such as a save that just finished.'
docs_path: toast
---

# Toast

`EuiToast` is a small note for ephemeral, live actions, such as "save complete". Do not use it for past events, such as "your report built 30 minutes ago". Do not show toasts when a session starts. To show toasts in the corner of the screen, use [Global toast list](/docs/components/global-toast-list/).

<!-- eui-story id="display-euitoast--documentation" label="EuiToast" height="111" -->

## Usage

- Always pass a `title`. Add `text` only if needed.
- `color` sets the type and default icon: `primary` for general info, `success` when something completed, `warning` when something is not behaving right but nothing stopped, `danger` when the task did not complete.
- `iconType` overrides the default icon. Do it only when a more specific icon adds meaning.
- `onClose` shows a dismiss button.
- `actionProps` adds a `primary` and an optional `secondary` action. A `secondary` action alone is not supported.
- `animationMs` shows a countdown animation on top of the toast.

## Guidelines

- A toast stays on screen about 10 seconds by default. Keep the title to one line. Do not put long detail or lists in a toast. Keep errors visible in the form or in a callout.
- Use one action, with a one-word label. For more actions, or an action that must interrupt the user, use a modal.
- For long content, show a summary and a button to the full message.
- Show one toast at a time.
- For create, add, delete, remove and save, use the object type, the name if short, and the past tense: "User 'Casey Smith' was added". Do not write "successfully".
- For many objects, use the count, not the names: "4 visualizations were deleted".

## API

<!-- eui-api definitions="EuiToast:toast/toast" -->

## Related guidance

- [Global toast list](/docs/components/global-toast-list/)
- [Modal](/docs/components/modal/)
