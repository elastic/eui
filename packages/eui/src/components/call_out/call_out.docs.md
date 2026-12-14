---
title: Callout
description: 'Important messages directly related to content on the page.'
docs_path: callout
---

# Callout

`EuiCallOut` displays important messages directly related to content on the page. Use `color` to convey meaning: information, success, warning or danger.

<!-- eui-story id="display-euicallout--documentation" label="EuiCallOut" height="180" controls="color,size" -->

## Usage

### Content

Use `title` and `text` for content. `children` is only kept for backwards compatibility.

### Color

- `primary`: general information.
- `success`: confirms a completed action.
- `warning`: something is not behaving right, but nothing stopped.
- `danger`: an error. The task is not complete.

Use a custom `iconType` only if it adds context and fits the `color`.

### Actions

Use `actionProps` for up to two actions. `primary` renders an `EuiButton` and `secondary` renders an `EuiButtonEmpty`. Color and size match the callout. `secondary` can be used on its own. The example below shows both patterns.

<!-- eui-story id="display-euicallout--documentation-actions" label="EuiCallOut with actions" height="292" -->

### Dismissing

Pass `onDismiss` to show a close button. Your code decides whether to keep rendering the callout.

### Size

Set `size="s"` for a permanent callout that should be less obstructive.

### Announcements

Set `announceOnMount` when the callout appears after a user action or needs immediate attention. It announces the title and content in an `aria-live` region. It is not needed on initial page load.

## Guidelines

### Titles and count

Always provide a `title`. Minimize the number of callouts per page.

### Order and color

Stack callouts by urgency: error, warning, info, then success. Use success callouts sparingly. Callouts are mostly for things that are broken.

### Actions

Limit callouts to one primary action. Add a secondary action only when a supporting option is needed.

## API

<!-- eui-api definitions="EuiCallOut:call_out/call_out" -->
