---
title: Comment
description: 'One entry in a comment list: a user message, or an update about an event.'
docs_path: comment
---

# Comment

`EuiComment` is one entry in an `EuiCommentList`. It adapts its design to the props you pass.

<!-- eui-story id="display-euicomment-euicomment--documentation" label="EuiComment" height="95" -->

## Usage

- With `children`, it renders a regular comment. Without `children`, it renders an update.
- `eventColor` sets the event background. The default is `subdued` for regular comments and `transparent` for updates.
- Use `event` for what happened, `timestamp` for when, and `username` for who. `eventIcon` shows before the username.
- Use `actions` for header actions, placed right of the metadata. Use `EuiButtonIcon` to trigger them.
- For many actions, group them in a `EuiContextMenu` inside a `EuiPopover`.

## Guidelines

- Always set `timelineAvatarAriaLabel`, with or without a `timelineAvatar`.
- Set `eventIconAriaLabel` when you set `eventIcon`.
- By default the avatar shows a `user` icon, built from `username`.
- To customize the avatar, pass an icon type, or a `EuiAvatar` to `timelineAvatar`. An icon type shows in a `subdued` avatar, which suits system updates.

## API

<!-- eui-api definitions="EuiComment:comment_list/comment" -->

`EuiCommentEvent` renders the comment header and body. Its props (`username`, `event`, `timestamp`, `eventColor`, `eventIcon`, `actions`) are part of `EuiComment`.

## Related guidance

- [Comment list](/docs/components/comment-list/)
- [Avatar](/docs/components/avatar/)
