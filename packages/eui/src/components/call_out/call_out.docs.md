---
title: Callout
description: 'Important messages directly related to content on the page.'
docs_path: callout
---

# Callout

`EuiCallOut` displays important messages directly related to content on the page. Use `color` to convey meaning: information, success, warning or danger.

<!-- eui-story id="display-euicallout--documentation" label="EuiCallOut" height="154" -->

## Usage

- Use `title` and `text` for content. `children` is only kept for backwards compatibility.
- `color="primary"` is for general information. `success` confirms a completed action. `warning` means something is not behaving right but nothing stopped. `danger` means an error: the task is not complete.
- Use `actionProps` for up to two actions. `primary` renders an `EuiButton` and `secondary` renders an `EuiButtonEmpty`. Color and size match the callout. `secondary` can be used on its own.
- Pass `onDismiss` to show a close button. Your code decides whether to keep rendering the callout.
- Set `size="s"` for a permanent callout that should be less obstructive.
- Set `announceOnMount` when the callout appears after a user action or needs immediate attention. It announces the title and content in an `aria-live` region. It is not needed on initial page load.
- Use a custom `iconType` only if it adds context and fits the `color`.

## Guidelines

- Always provide a `title`.
- Minimize the number of callouts per page.
- Stack callouts by urgency: error, warning, info, then success.
- Use success callouts sparingly. Callouts are mostly for things that are broken.
- Limit callouts to one primary action. Add a secondary action only when a supporting option is needed.

## API

<!-- eui-api definitions="EuiCallOut:call_out/call_out" -->
