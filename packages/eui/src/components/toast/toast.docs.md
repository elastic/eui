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

<!-- eui-do id="display-euitoast--current-action-toast" text="Use a toast for a brief message about the current action." height="87" -->

<!-- eui-dont id="display-euitoast--greeting-toast" text="Greet users with a toast when they open a page." height="87" -->

### Most often, it is a single line of text

Users should be able to read the message in 6 to 7 seconds, so set the toast lifetime accordingly. Get straight to the point and rarely use more than one line.

Do not cram a lot of detail into a toast. For example, form errors should stay visible in callouts and validation on the form. They do not need to be spelled out in the toast. Use a short toast such as "Check your form for errors".

<!-- eui-do id="display-euitoast--single-line-toast" text="A single line of text is readable at a glance." height="87" -->

<!-- eui-dont id="display-euitoast--error-list-toast" text="Cram a lot of detail into a toast. These errors should persist in callouts and validations on the form. They don't need to be spelled out in the toast." height="171" -->

### Toasts can have at most two actions

A toast should have one action most of the time. Use a one-word label. If you need a secondary action, you can include it.

If you need more actions, or the action is important enough to interrupt the user, use a [modal](/docs/components/modal/). For example, "All messages will be deleted" is better as a confirmation modal. Do not align buttons in toasts to the left.

<!-- eui-do id="display-euitoast--single-action-toast" text="Use only one action per toast and favor a one-word label." height="131" -->

<!-- eui-dont id="display-euitoast--multiple-actions-toast" text="Use multiple actions. Don't align buttons in toasts to the left. This message is better in a confirmation modal." height="171" -->

### Icons should emphasize actions

Each color shows a matching icon. Override it with `iconType` only when a more specific icon adds clear meaning. For example, do not use a help icon on a "Message sent" toast.

<!-- eui-do id="display-euitoast--default-icon-toasts" text="The default icons communicate message type at a glance. Override with iconType only when a more specific icon adds clear meaning." height="186" -->

<!-- eui-dont id="display-euitoast--unrelated-icon-toast" text="Override the icon with something unrelated or hard to understand. It distracts from the message." height="87" -->

### Display one toast at a time

Users should be able to take in all the details of one toast before the next one arrives. Do not stack toasts.

<!-- eui-do id="display-euitoast--single-toast" text="Display one toast at a time." height="87" -->

<!-- eui-dont id="display-euitoast--stacked-toasts" text="Stack toasts." height="230" -->

### Keep messages as short as possible

For common actions such as create, add, delete, remove and save, include the object type, the object name if available, and the past tense of the action. Include the name only if it is not too long, and use single quotation marks around it if that clarifies the meaning. Do not use the generic "Your object".

<!-- eui-do id="display-euitoast--object-name-toast" text="Include the object name if it's not too long. Use single quotation marks around the object name if it helps clarify meaning." height="87" -->

<!-- eui-dont id="display-euitoast--generic-object-toast" text="Use the generic 'Your object.'" height="87" -->

Do not include the word "successfully". It is implied.

<!-- eui-do id="display-euitoast--success-message-format" text="Use this format for a success message." height="135" -->

<!-- eui-dont id="display-euitoast--successfully-in-message" text="Include 'successfully.'" height="111" -->

For a message about multiple objects, include the object count, but not the names of the objects.

<!-- eui-do id="display-euitoast--object-count-toast" text="Include the object count." height="87" -->

<!-- eui-dont id="display-euitoast--object-names-list-toast" text="Overwhelm the user by listing the names of all the objects." height="135" -->

### Use call-to-action buttons when the content needs more room

Sometimes the content is too involved to fit in the small space of a toast. This is common for long error messages. Use the toast to give a summary and an action button that leads to the full message.

For example, use "Your visualization has an error" with the text "The maximum bucket size of 200 was exceeded" and an action "See the full error". Do not put a callout with a long error trace inside the toast.

<!-- eui-do id="display-euitoast--summary-with-action" text="Use the toast message to provide a summary and a button to link to the full content." height="155" -->

<!-- eui-dont id="display-euitoast--error-trace-call-out-toast" text="Cram a lot of content into the small space of a toast." height="241" -->

## API

<!-- eui-api definitions="EuiToast:toast/toast" -->

## Related guidance

- [Global toast list](/docs/components/global-toast-list/)
- [Modal](/docs/components/modal/)
