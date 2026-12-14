---
title: Global toast list
description: 'Show a stack of toasts in a corner of the screen and dismiss them on a timer.'
docs_path: global-toast-list
---

# Global toast list

`EuiGlobalToastList` shows a stack of [toasts](/docs/components/toast/) at the bottom of the screen and dismisses them after a time. You own the toast state. Add toasts to `toasts` and remove them in `dismissToast`.

<!-- eui-story id="display-euitoast-euiglobaltoastlist-euiglobaltoastlist--documentation" label="EuiGlobalToastList" height="320" controls="showNotificationBadge,side" -->

## Usage

### Toast state

Each toast in `toasts` needs a unique `id`. `text` is the toast body. `dismissToast` is required and must remove the toast from your state. Toasts do not dismiss while the user interacts with them.

The example below adds toasts to state and removes them in `dismissToast`. Clear all shows once there are enough toasts.

<!-- eui-story id="display-euitoast-euiglobaltoastlist-euiglobaltoastlist--documentation-state" label="EuiGlobalToastList with state" height="320" -->

### Lifetime

`toastLifeTimeMs` is required. A toast can set its own `toastLifeTimeMs` to override it.

### Placement

`side` puts the list on the `right` (default) or the `left`.

### Clear all and count

A "Clear all" button shows once the list reaches `showClearAllButtonAt` toasts (default `3`). Use `0` to hide it. `onClearAllToasts` runs when it is clicked.

Use `showNotificationBadge` to show the number of toasts.

### Screen reader role

The list uses `role="log"` by default. Use `alert` only if every toast needs immediate attention.

## Guidelines

Set a lifetime so users can read a toast in 6 to 7 seconds. Follow the [toast](/docs/components/toast/) guidelines for content.

## API

`EuiGlobalToastListItem` renders each toast in the list. You do not use it directly.

<!-- eui-api definitions="EuiGlobalToastList:toast/global_toast_list,EuiGlobalToastListItem:toast/global_toast_list_item" -->

## Related guidance

- [Toast](/docs/components/toast/)
