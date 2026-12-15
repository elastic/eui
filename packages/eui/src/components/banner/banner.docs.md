---
title: Banner
description: 'A full-width announcement for product-level messages such as new features, promotions or onboarding nudges.'
docs_path: banner
---

# Banner

`EuiBanner` is a full-width announcement component used to surface promotional or informational messages.

<!-- eui-story id="display-euibanner--basic" label="EuiBanner" height="154" width="768" controls="color,size" -->

## Types

:::{note} `EuiBanner` vs `EuiCallOut`
- Use `EuiBanner` for broad, product-level announcements such as new features, promotions or onboarding nudges.
- Use [`EuiCallOut`](/docs/components/callout/) for inline, contextual feedback that is directly related to the content on the page, such as warnings, errors or confirmation messages.
:::

## Usage

### Content

The component requires a `title` and a `media` element. All other props are optional.

Use `text` for supporting copy below the title. `children` render directly below `text`. `headingElement` sets the heading level of the title (`h2` by default).

### With actions

Use `actionProps.primary` and `actionProps.secondary` to render call-to-action buttons. Set `fill` in `actionProps.primary` to opt in to a filled style for extra emphasis.

<!-- eui-story id="display-euibanner--action-buttons" label="EuiBanner with actions" height="246" width="768" -->

### Dismissible

Pass an `onDismiss` callback to render a dismiss button in the top-right corner, so users can close the banner. `dismissButtonProps` passes extra props to that button. The banner does not hide itself, so remove it in your own state when `onDismiss` fires.

<!-- eui-story id="display-euibanner--dismissible" label="Dismissible EuiBanner" height="202" width="768" -->

### Size and color

Use `size` to control the visual density. The `'s'` variant uses a more compact layout and expects a smaller `media` element. Use it for persistent but less prominent messages.

`color` controls the background of the banner. Choose it depending on the surrounding content and the emphasis you want:

- `highlighted` (default) makes the announcement stand out.
- `plain` fits a banner that sits on an already tinted surface.

## Guidelines

### Placement and priority

Show no more than one banner on a page at a time. If multiple announcements compete, decide which has the highest priority and show only that one.

Use `EuiBanner` for product-level announcements such as new features, promotions or onboarding nudges. Do not use it for error messages or validation feedback.

### Actions

A banner supports at most two action buttons: one primary and one secondary. A secondary action only renders when a primary action is also present.

The primary button is non-filled by default. Use the filled style (`fill`) sparingly, as an opt-in emphasis.

### Media

Every banner requires a `media` element. The banner stretches the media into a square (1:1) slot, so a custom image that is too small will look blurry.

### Screen reader announcements

Set `announceOnMount` to have screen readers announce the content when the banner mounts. Use it only when the announcement is immediately relevant, for example as feedback to a user action. Avoid it on initial page load, because it creates noise for assistive technology users.

## API

<!-- eui-api definitions="EuiBanner:banner/banner" -->

## Related guidance

- [Callout](/docs/components/callout/)
