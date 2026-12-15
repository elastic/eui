---
title: Beta badge
description: 'A badge that marks a feature as not yet generally available.'
docs_path: beta-badge
---

# Beta badge

`EuiBetaBadge` calls out features that are not GA, usually with the label "Beta" or "Lab". Use it to set expectations about maturity, support and stability.

<!-- eui-story id="display-euibetabadge--basic" label="EuiBetaBadge" height="55" controls="color,label,size" -->

## Types

There are two pre-GA stages: technical preview and beta (see [Choosing pre-GA badges](#choosing-pre-ga-badges)). A badge has a default form, with a label, and a short form, with an icon.

Use `color` to set the look: `hollow` (default), `accent`, `subdued` or `warning`. In the examples, `hollow` and `accent` mark Beta and Technical preview, and `subdued` and `warning` mark a Deprecated feature.

## Usage

### Label and tooltip

Set `label` to one word, such as "Beta" or "Lab". Set `tooltipContent` to explain the purpose of the badge.

`title` sets the tooltip title or the `title` attribute. It defaults to `label`. `label` can be a `ReactNode` only when `title` or `tooltipContent` is set.

### Icons

With `iconType`, the badge shows only the icon and the label becomes the title. Use an icon only when attaching the beta badge to small components.

<!-- eui-story id="display-euibetabadge--with-icon" label="With icon" height="55" -->

### Clickable badges

Set `href` or `onClick` to make the badge clickable.

<!-- eui-story id="display-euibetabadge--clickable" label="Clickable" height="55" -->

### Size and alignment

Set `size` to `s` or `m`. `alignment` sets the `vertical-align` CSS property (`baseline` by default, or `middle`). Use it to line the badge up next to titles.

<!-- eui-story id="display-euibetabadge--aligned-with-title" label="Aligned with title" height="54" -->

### In other components

You can use beta badges with `EuiCard` and `EuiKeyPadMenuItem`, which render one through their beta badge props.

## Guidelines

Badges in the interface indicate upcoming features and product innovations that are available for testing. They set user expectations about the maturity, support and stability of a feature.

### Choosing pre-GA badges

When a feature becomes available before it is officially Generally Available (GA), mark it with a badge. A badge has a default form and a short form (with a simple icon). With both forms, a tooltip explains what the stage means for the feature, so users get the correct expectations.

Features don't necessarily go through each stage. A feature can start at Beta, or start at Technical preview and be announced as GA next.

| Stage | Technical preview | Beta | GA |
| --- | --- | --- | --- |
| Description | Experimental features that may not be kept or that may change fundamentally. | Features nearing GA that are not expected to fundamentally change for GA. | Features that are officially supported for production usage. |
| Default label | `TECHNICAL PREVIEW` | `BETA` | N/A |
| Short label (navigation and contextual menus) | `flask` icon | `beta` icon | N/A |
| Tooltip | `This functionality is experimental and not supported. It may change or be removed at any time.` | `This functionality is still under development and not ready for production usage.` | N/A |
| User expectations and perception | Unstable. For testing an innovation. Bugs and breaking changes are perceived as normal. | Fairly stable. For evaluating or testing an awaited feature. The feature is almost ready. There might be some bugs and UX or API refinements. | Production-ready. The feature is ready for production workloads. |

## API

<!-- eui-api definitions="EuiBetaBadge:badge/beta_badge/beta_badge" -->

## Related guidance

- [Badge](/docs/components/badge/)
- [Card](/docs/components/card/)
- [Key pad menu](/docs/components/key-pad-menu/)
