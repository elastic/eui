---
title: Badge
description: 'A short label that highlights a piece of information such as a status or a tag.'
docs_path: badge
---

# Badge

`EuiBadge` highlights key pieces of information. Badges stay on one line and truncate when they run out of space.

<!-- eui-story id="display-euibadge-euibadge--documentation" label="EuiBadge" height="48" controls="color,fill,isDisabled" -->

## Types

Set `color` to a named color or a hex value. Named colors are non-filled by default. Use `fill` for more intense colors. `fill` has no effect on hex colors.

For counts, use [notification badge](/docs/components/badge-notification/). For features that are not GA, use [beta badge](/docs/components/beta-badge/).

## Usage

### Icons

Use `iconType` with `iconSide` to add an icon on the left (default) or right. Use `iconOnClick` with `iconOnClickAriaLabel` to make only the icon clickable, for example a remove action.

### Clickable badges

Use `onClick` with `onClickAriaLabel` to make the badge a button. Use `href` to render a link.

:::{note} `onClick` with `iconOnClick`
With both `onClick` and `iconOnClick`, `EuiBadge` avoids nested button tags by changing its contents. Props that are not explicit to `EuiBadge` always go on the main `button` tag, which may sit inside the outer tag.
:::

The example below has both handlers.

<!-- eui-story id="display-euibadge-euibadge--documentation-both-click-handlers" label="EuiBadge both click handlers" height="48" -->

### Disabled state

`isDisabled` overrides `color` and uses the same style for every color.

### Long text

Badges set their text as the `title` attribute, so the full text shows when it is truncated.

Wrap several badges in `EuiBadgeGroup` so they wrap and truncate correctly.

## Guidelines

### Health status

Badges can show health status where many statuses repeat, for example in tables. Use `success` for healthy, `warning`, `danger` for critical and `default` for unknown.

## API

<!-- eui-api definitions="EuiBadge:badge/badge" -->

## Related guidance

- [Badge group](/docs/components/badge-group/)
- [Notification badge](/docs/components/badge-notification/)
- [Beta badge](/docs/components/beta-badge/)
