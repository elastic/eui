---
title: Comment
description: 'One entry in a comment list: a user message, or an update about an event.'
docs_path: comment
---

# Comment

`EuiComment` is one entry in an `EuiCommentList`. It adapts its design to the props you pass.

<!-- eui-story id="display-euicomment-euicomment--documentation" label="EuiComment" height="95" controls="eventColor" -->

## Types

With `children`, it renders a regular comment. Without `children`, it renders an update.

## Usage

### Event and metadata

Use `event` for what happened, `timestamp` for when, and `username` for who. `eventIcon` shows before the username.

`eventColor` sets the event background. The default is `subdued` for regular comments and `transparent` for updates.

### Actions

Use `actions` for header actions, placed right of the metadata. Use `EuiButtonIcon` to trigger them. For many actions, group them in an `EuiContextMenu` inside an `EuiPopover`. The example below does this.

<!-- eui-story id="display-euicomment-euicomment--documentation-actions" label="EuiComment actions" height="340" -->

## Guidelines

### Avatars

:::{accessibility}
Always set `timelineAvatarAriaLabel` for every `EuiComment`, with or without a `timelineAvatar`.
:::

By default the avatar shows a `user` icon, built from `username`. To customize it, pass an icon type, or an `EuiAvatar` to `timelineAvatar`. An icon type shows in a `subdued` avatar, which suits system updates.

### Event icons

Set `eventIconAriaLabel` when you set `eventIcon`.

## API

<!-- eui-api definitions="EuiComment:comment_list/comment" -->

`EuiCommentEvent` renders the comment header and body. Its props (`username`, `event`, `timestamp`, `eventColor`, `eventIcon`, `actions`) are part of `EuiComment`.

## Related guidance

- [Comment list](/docs/components/comment-list/)
- [Avatar](/docs/components/avatar/)
