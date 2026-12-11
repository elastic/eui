---
title: Global toast list
description: 'Show a stack of toasts in a corner of the screen and dismiss them on a timer.'
docs_path: global-toast-list
---

# Global toast list

`EuiGlobalToastList` renders [toasts](/docs/components/toast/) at the bottom of the screen and dismisses them after a time. You own the toast state: add to `toasts` and remove in `dismissToast`.

<!-- eui-story id="display-euitoast-euiglobaltoastlist-euiglobaltoastlist--documentation" label="EuiGlobalToastList" height="320" -->

## Usage

- `toasts` is a list of toast props. Each needs a unique `id`. `text` is the toast body.
- `dismissToast` is required. Remove the toast from your state in it.
- `toastLifeTimeMs` is required. A toast can override it with its own `toastLifeTimeMs`.
- Toasts do not dismiss while the user interacts with them.
- `side` puts the list on the `right` (default) or `left`.
- A "Clear all" button shows at `showClearAllButtonAt` toasts (default `3`). Use `0` to turn it off. `onClearAllToasts` fires on click.
- `showNotificationBadge` shows the number of toasts.
- `role` defaults to `log`. Use `alert` only if all toasts need immediate attention.

## Guidelines

- Set a lifetime so users can read a toast in 6 to 7 seconds.
- Follow the [toast](/docs/components/toast/) guidelines for content.

## API

`EuiGlobalToastListItem` renders each toast in the list. You do not use it directly.

<!-- eui-api definitions="EuiGlobalToastList:toast/global_toast_list,EuiGlobalToastListItem:toast/global_toast_list_item" -->

## Related guidance

- [Toast](/docs/components/toast/)
