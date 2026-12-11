---
title: Badge
description: 'A short label that highlights a piece of information such as a status or a tag.'
docs_path: badge
---

# Badge

`EuiBadge` highlights key pieces of information. Badges stay on one line and truncate when they run out of space.

<!-- eui-story id="display-euibadge-euibadge--documentation" label="EuiBadge" height="48" -->

## Usage

- Set `color` to a named color or a hex value. Named colors are non-filled by default. Use `fill` for more intense colors. `fill` has no effect on hex colors.
- Use `iconType` with `iconSide` to add an icon on the left (default) or right.
- Use `onClick` with `onClickAriaLabel` to make the badge a button. Use `href` to render a link.
- Use `iconOnClick` with `iconOnClickAriaLabel` to make only the icon clickable, for example a remove action. With both `onClick` and `iconOnClick`, the badge avoids nested buttons. Extra props go on the main `button` tag.
- `isDisabled` overrides `color` and uses the same style for every color.
- Badges set their text as the `title` attribute, so the full text shows when it is truncated.
- Wrap several badges in `EuiBadgeGroup` so they wrap and truncate correctly.

## Guidelines

- Badges can show health status where many statuses repeat, for example in tables: `success` for healthy, `warning`, `danger` for critical and `default` for unknown.
- For counts, use `EuiNotificationBadge`. For features that are not GA, use `EuiBetaBadge`.

## API

<!-- eui-api definitions="EuiBadge:badge/badge" -->

## Related guidance

- [Badge group](/docs/components/badge-group/)
- [Notification badge](/docs/components/badge-notification/)
- [Beta badge](/docs/components/beta-badge/)
