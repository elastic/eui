---
title: Toast
description: 'A short message about a live action, such as a save that just finished.'
docs_path: toast
---

# Toast

`EuiToast` is a small note that appears in the bottom right of the screen. Use it for ephemeral, live actions, such as "Save complete" or "Something just finished right now".

Do not use it for historical actions, such as "Your report built 30 minutes ago". A user should never be greeted with toasts when starting a session. Keep toasts brief and avoid long paragraphs of text or titling.

<!-- eui-story id="display-euitoast--basic" label="EuiToast" height="111" controls="color,text,title" -->

## Types

Each `color` shows a specific type of toast and a matching icon by default.

- `primary` (default): general information. It relays neutral information, such as an ongoing action.
- `success`: something completed successfully. Success toasts are the most commonly used.
- `warning`: warns the user against decisions they might regret. Show it when the program detects that something is not behaving right, but it did not cause any termination.
- `danger`: something went wrong, for example an error. Show it when the issue is terminal. This does not always mean that the operation stops completely, but the task is not complete.

## Usage

### Toast list

`EuiToast` renders a single toast. To show toasts in the bottom corner of the screen, stack them and dismiss them on a timer, use the [global toast list](/docs/components/global-toast-list/).

### Colors and icons

Each `color` renders a matching icon by default. Use `iconType` to override it. See [Icons should emphasize actions](#icons-should-emphasize-actions).

<!-- eui-story id="display-euitoast--custom-icon" label="EuiToast with a custom icon" height="111" -->

### Actions

`onClose` adds a dismiss button. `actionProps` adds a `primary` action and an optional `secondary` action. A `secondary` action on its own, without a `primary`, is not supported.

<!-- eui-story id="display-euitoast--action-buttons" label="EuiToast with actions" height="155" -->

### Countdown animation

Set `animationMs` to show a countdown animation on top of the toast. It shows the time that remains until the toast is dismissed.

<!-- eui-story id="display-euitoast--countdown-animation" label="EuiToast with a countdown animation" height="167" -->

## Guidelines

### Use a toast for a timely message

Toasts are for short feedback about a user action. A toast should contain a message about a current action, not a historical action.

Do: "Your folder was moved". Don't greet users with a toast when they open a page, such as "Haven't seen you in a while".

### Most often, it is a single line of text

Users should be able to read the message in 6 to 7 seconds, so set the toast lifetime accordingly. Get straight to the point and rarely use more than one line.

Do not cram a lot of detail into a toast. For example, form errors should stay visible in callouts and validation on the form. They do not need to be spelled out in the toast. Use a short toast such as "Check your form for errors".

### Toasts can have at most two actions

A toast should have one action most of the time. Use a one-word label. If you need a secondary action, you can include it.

If you need more actions, or the action is important enough to interrupt the user, use a [modal](/docs/components/modal/). For example, "All messages will be deleted" is better as a confirmation modal. Do not align buttons in toasts to the left.

### Icons should emphasize actions

Each color shows a matching icon. Override it with `iconType` only when a more specific icon adds clear meaning. For example, do not use a help icon on a "Message sent" toast.

### Display one toast at a time

Users should be able to take in all the details of one toast before the next one arrives. Do not stack toasts.

### Keep messages as short as possible

For common actions such as create, add, delete, remove and save, include the object type, the object name if available, and the past tense of the action. Include the name only if it is not too long, and use single quotation marks around it if that clarifies the meaning. Do not use the generic "Your object".

- Do: "User 'Casey Smith' was added"
- Don't: "Your object has been saved"

Do not include the word "successfully". It is implied.

- Do: "Dashboard 'My_dashboard' was saved"
- Don't: "Dashboard 'My_dashboard' was successfully saved"

For a message about multiple objects, include the object count, but not the names of the objects.

- Do: "4 visualizations were deleted"
- Don't: "Visualization 1, Visualization 2, Visualization 3, and Visualization 4 were deleted"

### Use call-to-action buttons when the content needs more room

Sometimes the content is too involved to fit in the small space of a toast. This is common for long error messages. Use the toast to give a summary and an action button that leads to the full message.

For example, use "Your visualization has an error" with the text "The maximum bucket size of 200 was exceeded" and an action "See the full error". Do not put a callout with a long error trace inside the toast.

<!-- eui-story id="display-euitoast--summary-with-action" label="EuiToast with a summary and an action" height="155" -->

## API

<!-- eui-api definitions="EuiToast:toast/toast" -->

## Related guidance

- [Global toast list](/docs/components/global-toast-list/)
- [Modal](/docs/components/modal/)
