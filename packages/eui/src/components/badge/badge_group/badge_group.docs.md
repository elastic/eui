---
title: Badge group
description: 'A wrapper that spaces, wraps and truncates multiple badges.'
docs_path: badge-group
---

# Badge group

`EuiBadgeGroup` wraps several `EuiBadge` components. It handles spacing, wrapping and truncation when space is limited.

<!-- eui-story id="display-euibadge-euibadgegroup--documentation" label="EuiBadgeGroup" height="48" controls="gutterSize" -->

## Usage

### Spacing

Use `gutterSize` to set the space between badges: `none`, `xs` (default) or `s`.

### Wrapping and truncation

Badges space themselves automatically when used repeatedly, but it is best practice to wrap them in `EuiBadgeGroup`. It makes them wrap properly when space is limited.

Each badge stays on a single line. Text that is wider than the parent is truncated, and badges set their inner text as the `title` attribute so the browser shows the full text. This works for plain badges, badges with icons, and badges with `onClick` or `iconOnClick`. The example below shows truncation in a narrow container.

<!-- eui-story id="display-euibadge-euibadgegroup--documentation-truncation" label="EuiBadgeGroup truncation" height="112" -->

## API

<!-- eui-api definitions="EuiBadgeGroup:badge/badge_group/badge_group" -->

## Related guidance

- [Badge](/docs/components/badge/)
