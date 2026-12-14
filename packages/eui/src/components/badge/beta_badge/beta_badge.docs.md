---
title: Beta badge
description: 'A badge that marks a feature as not yet generally available.'
docs_path: beta-badge
---

# Beta badge

`EuiBetaBadge` calls out features that are not GA, usually with the label "Beta" or "Lab". Use it to set expectations about maturity, support and stability.

<!-- eui-story id="display-euibetabadge--documentation" label="EuiBetaBadge" height="55" controls="color,label,size" -->

## Types

There are two stages: technical preview and beta. The table under Guidelines lists the label and tooltip for each. Use `color` to set the look: `hollow` (default), `accent`, `subdued` or `warning`.

## Usage

### Label and tooltip

Set `label` to one word. Set `tooltipContent` to explain what the badge means.

`title` sets the tooltip title or the `title` attribute. It defaults to `label`. `label` can be a `ReactNode` only when `title` or `tooltipContent` is set.

### Icons

With `iconType`, the badge shows only the icon and the label becomes the title. Use an icon only on small components.

### Clickable badges

Set `href` or `onClick` to make the badge clickable.

### Size and alignment

Set `size` to `s` or `m`. Use `alignment` to line the badge up next to titles.

### In other components

`EuiCard` and `EuiKeyPadMenuItem` can render a beta badge through their beta badge props.

## Guidelines

Features do not need to go through every stage. A feature can start at Beta, or start at Technical preview and go straight to GA.

| Stage | Technical preview | Beta |
| --- | --- | --- |
| Meaning | Experimental. May not be kept or may change fundamentally. | Nearing GA. Not expected to change fundamentally. |
| Label | `TECHNICAL PREVIEW` | `BETA` |
| Short label (navigation and contextual menus) | `flask` icon | `beta` icon |
| Tooltip | `This functionality is experimental and not supported. It may change or be removed at any time.` | `This functionality is still under development and not ready for production usage.` |
| User expectation | Unstable. Bugs and breaking changes are normal. | Fairly stable. Some bugs and refinements are possible. |

## API

<!-- eui-api definitions="EuiBetaBadge:badge/beta_badge/beta_badge" -->

## Related guidance

- [Badge](/docs/components/badge/)
- [Card](/docs/components/card/)
- [Key pad menu](/docs/components/key-pad-menu/)
