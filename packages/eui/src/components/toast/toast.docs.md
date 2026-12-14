---
title: Toast
description: 'A short message about a live action, such as a save that just finished.'
docs_path: toast
---

# Toast

`EuiToast` is a small note about a live action, such as "Save complete". Do not use it for past events, such as "Your report built 30 minutes ago", and do not show toasts when a session starts.

<!-- eui-story id="display-euitoast--documentation" label="EuiToast" height="111" controls="color,text,title" -->

## Types

Set `color` to choose the type. `primary` is for general info. `success` is for when something completed. `warning` is for when something is not behaving right, but nothing stopped. `danger` is for when the task did not complete. `color` also sets the default icon.

To show toasts in a corner of the screen, use [global toast list](/docs/components/global-toast-list/).

## Usage

### Content

Always pass a `title`. Add `text` only when it is needed. Use `iconType` only when a more specific icon adds meaning.

### Actions and dismissal

`onClose` adds a dismiss button. `actionProps` adds a `primary` action and an optional `secondary` action. A `secondary` action on its own is not supported.

<!-- eui-story id="display-euitoast--documentation-actions" label="EuiToast with actions" height="155" -->

`animationMs` shows a countdown on top of the toast.

## Guidelines

### Length

A toast stays on screen for about 10 seconds by default. Keep the title to one line. Do not put long detail or lists in a toast. For long content, show a summary and a button to the full message. Keep errors visible in the form or in a callout instead.

### Actions

Use one action with a one-word label. For more actions, or an action that must interrupt the user, use a [modal](/docs/components/modal/).

### Number of toasts

Show one toast at a time.

### Wording

For create, add, delete, remove and save, use the object type, the name if it is short, and the past tense: "User 'Casey Smith' was added". Do not write "successfully". For many objects, use the count, not the names: "4 visualizations were deleted".

## API

<!-- eui-api definitions="EuiToast:toast/toast" -->

## Related guidance

- [Global toast list](/docs/components/global-toast-list/)
- [Modal](/docs/components/modal/)
