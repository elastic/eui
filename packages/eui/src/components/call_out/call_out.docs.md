---
title: Callout
description: 'Important messages directly related to content on the page.'
docs_path: callout
---

# Callout

`EuiCallOut` displays important messages directly related to content on the page. Use `color` to convey meaning: information, success, warning or danger.

<!-- eui-story id="display-euicallout--basic" label="EuiCallOut" height="180" controls="color,size" -->

## Types

Default settings produce a basic, primary-colored callout with a preset icon. Most often, callouts are configured with `color` to convey semantic meaning: important information, confirmation, warnings, errors and highlights.

### Info

Use the default `primary` color to communicate general information to the user. A callout can have a long `title` and `text` (which can include links), only a `title`, or use `size="s"` for non-intrusive but constant messages.

### Success

Use `success` to notify the user of an action that completed successfully. Use success callouts sparingly. Callouts are typically used for things that are broken rather than things that succeed.

### Warning

Use `warning` to warn the user against decisions they might regret. A warning message is for when the program detects that something is not behaving right, but it didn't cause any termination.

### Danger

Use `danger` to let the user know that something went wrong, for example to communicate an error. An error message is for when the issue is terminal. This doesn't always mean the operation stops completely, but the task is not complete.

## Usage

### Content

Use `title` and `text` for content. `children` is supported for backwards compatibility, but `title` and `text` should cover most use cases.

### Icon

Use a custom `iconType` only if it adds context. Make sure it fits the callout's `color`.

<!-- eui-story id="display-euicallout--custom-icon" label="EuiCallOut with custom icon" height="110" -->

### Actions

Use `actionProps` to add up to two actions to a callout. The `primary` action renders as an `EuiButton` and the `secondary` action renders as an `EuiButtonEmpty`. Color and size are automatically matched to the callout and can't be customized.

A secondary action can be provided on its own, but most commonly is paired with a primary action.

<!-- eui-story id="display-euicallout--action-buttons" label="EuiCallOut with actions" height="292" -->

### Dismissible callouts

To render a cross icon in the top right hand corner, pass an `onDismiss` callback. Your code decides whether to keep rendering the callout, for example by keeping the state in `useState`. To remember the dismissal across page loads, store it in local storage.

<!-- eui-story id="display-euicallout--dismissible" label="Dismissible EuiCallOut" height="130" -->

### Size

If the callout has a permanent spot in the UI but needs to be less obstructive, set `size="s"`.

### Screen reader announcements

Set `announceOnMount` to announce the callout's content to screen readers when it first appears. The title and content are announced through an `aria-live` region. The announcement is cleared after 2 seconds to prevent duplicate DOM content, but screen readers keep reading the message after it is cleared.

<!-- eui-story id="display-euicallout--announce-on-mount" label="EuiCallOut announced on mount" height="68" -->

Generally you won't need this prop when a callout is rendered on initial page load, because screen readers encounter the content during normal page navigation. Use `announceOnMount` when the callout appears as the result of a user action or contains information that needs immediate attention.

## Guidelines

### Number of callouts

Minimize the number of callouts per page.

### Titles

Always provide a `title`.

### Order

Stack callouts in the order in which they require users' attention: error, warning, info, and then success.

### Actions

Limit callouts to one primary action. Add a secondary action only when a supporting option is needed.

## API

<!-- eui-api definitions="EuiCallOut:call_out/call_out" -->
