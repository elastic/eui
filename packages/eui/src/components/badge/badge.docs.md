---
title: Badge
description: 'A short label that highlights a piece of information such as a status or a tag.'
docs_path: badge
---

# Badge

`EuiBadge` highlights key pieces of information. Badges stay on one line and truncate when they run out of space.

<!-- eui-story id="display-euibadge-euibadge--playground" label="EuiBadge" height="48" controls="color,fill,isDisabled" -->

## Types

`EuiBadge` is the default badge. Related components cover other cases:

- For the number of notifications, alerts or hidden selections, use [notification badge](/docs/components/badge-notification/).
- For features that are not GA, use [beta badge](/docs/components/beta-badge/).
- For several badges together, use [badge group](/docs/components/badge-group/).

## Usage

### Color options

Configure the color with `color` and the related `fill` prop. When `color` is a named color, `fill` decides whether the badge uses filled (more intense) or non-filled (less intense) colors. All badges are non-filled by default.

The named colors are `default`, `hollow`, `primary`, `accent`, `neutral`, `success`, `warning`, `risk` and `danger`. You can also pass a custom color as a hex, rgb(a) or hsv value. `fill` has no effect on custom colors.

<!-- eui-story id="display-euibadge-euibadge--colors" label="Colors" height="72" -->

### Disabled state

`isDisabled` overrides `color`. Regardless of the assigned color, all badges use the same disabled styles.

<!-- eui-story id="display-euibadge-euibadge--disabled" label="Disabled" height="48" -->

### Badge with icon

Use `iconType` to add an icon. `iconSide` sets the side, `left` (default) or `right`. A badge can also have only an icon.

<!-- eui-story id="display-euibadge-euibadge--with-icon" label="With icon" height="48" -->

### Badge with onClick events

Badges can have an `onClick` on the badge itself, on the icon inside the badge, or on both. Use `onClick` with `onClickAriaLabel` for the badge, and `iconOnClick` with `iconOnClickAriaLabel` for the icon. The icon handler is useful when badges are part of other components, like a tag system with autocomplete that needs close events.

:::{note} `onClick` with `iconOnClick`
With both `onClick` and `iconOnClick`, `EuiBadge` avoids nested button tags by changing its contents. Props that are not explicit to `EuiBadge` always go on the main `button` tag, which may sit inside the outer tag.
:::

The example below has both handlers.

<!-- eui-story id="display-euibadge-euibadge--both-click-handlers" label="EuiBadge both click handlers" height="48" -->

### Badge with href

Pass `href` to render the badge as an anchor. The anchor supports `target`, `iconType` with `iconOnClick`, and `isDisabled`.

<!-- eui-story id="display-euibadge-euibadge--with-href" label="With href" height="48" -->

### Badge groups and truncation

Badges, like buttons, are always a single line of text. The text does not wrap. It is truncated when the badge reaches the width of its parent.

Because of this, badges set their inner text as the `title` attribute, so the browser shows the full text in a default tooltip.

<!-- eui-story id="display-euibadge-euibadge--truncation" label="Truncation" height="64" -->

Wrap multiple badges in `EuiBadgeGroup` for correct wrapping, truncation and spacing. See [badge group](/docs/components/badge-group/).

## Guidelines

### Badge for health status

Badges can work as health status indicators where many statuses repeat, for example in tables. Use `success` for healthy, `warning` for warning, `danger` for critical and `default` for unknown.

<!-- eui-story id="display-euibadge-euibadge--health-status" label="Health status" height="48" -->

### Grouping

Badges space themselves automatically when used repeatedly. It is best practice to wrap them in `EuiBadgeGroup` so they wrap properly when space is limited.

## API

<!-- eui-api definitions="EuiBadge:badge/badge" -->

## Related guidance

- [Badge group](/docs/components/badge-group/)
- [Notification badge](/docs/components/badge-notification/)
- [Beta badge](/docs/components/beta-badge/)
