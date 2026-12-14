---
title: Banner
description: 'A full-width announcement for product-level messages such as new features, promotions or onboarding nudges.'
docs_path: banner
---

# Banner

`EuiBanner` is a full-width announcement component. It surfaces promotional or informational messages.

<!-- eui-story id="display-euibanner--documentation" label="EuiBanner" height="154" width="768" controls="color,size" -->

## Usage

### Content and actions

`title` and `media` are required. All other props are optional.

Use `actionProps.primary` and `actionProps.secondary` for call-to-action buttons. Set `fill` in `actionProps.primary` for a filled button.

Pass `onDismiss` to render a dismiss button in the top-right corner.

### Size and color

Use `size="s"` for a compact layout. It expects a smaller `media` element.

Use `color` to set the background. Pick it based on the surrounding content and the emphasis you want.

## Guidelines

### Announcements

:::{note} `EuiBanner` vs `EuiCallOut`
- Use `EuiBanner` for broad, product-level announcements such as new features, promotions or onboarding nudges.
- Use [`EuiCallOut`](/docs/components/callout/) for inline, contextual feedback tied to the page content, such as warnings, errors or confirmation messages.
:::

Show no more than one banner on a page at a time. Show the one with the highest priority.

### Actions

A banner supports at most two actions: one primary and one secondary. A secondary action only renders when a primary action is also present.

Use the filled primary action sparingly.

### Media

The banner stretches `media` to fill its slot. A small image will look blurry.

## API

<!-- eui-api definitions="EuiBanner:banner/banner" -->

## Related guidance

- [Callout](/docs/components/callout/)
