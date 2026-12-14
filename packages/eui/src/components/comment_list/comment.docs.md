---
title: Comment
description: 'One entry in a comment list: a user message, or an update about an event.'
docs_path: comment
---

# Comment

`EuiComment` is one entry in an `EuiCommentList`. It adapts its design to the props you pass.

<!-- eui-story id="display-euicomment-euicomment--documentation" label="EuiComment" height="95" controls="eventColor" -->

## Types

The props you pass decide which type of comment renders.

- **Regular**: has `children` and at least one of `event`, `timestamp`, `eventIcon` or `actions`. The header and the message render in a panel. `eventColor` defaults to `highlighted`.
- **Update**: has no `children`, so it shows only the header. Use it for logged actions, such as a system event. `eventColor` defaults to `transparent`.
- **Custom**: has only a `username` and `children`. It renders only the children, with no header (the username does not show) and no panel padding. Use it for custom content, such as a form.

<!-- eui-story id="display-euicomment-euicomment--comment-types" label="EuiComment types" height="207" -->

## Usage

### Anatomy

A comment combines these props:

1. `timelineAvatar`: the avatar that shows who wrote the comment.
2. `eventIcon`: an icon before the username.
3. `username`: the author of the comment.
4. `event`: what took place.
5. `timestamp`: when it took place. You set the format.
6. `actions`: custom actions in the comment header.
7. `children`: a user message or any custom component.

### Event color

`eventColor` sets the background color of the comment panel. Use a color other than the default to draw attention, for example `danger` for an error or a failed system action.

### Timeline avatar

The timeline avatar is an important part of the comment.

- By default, each `EuiComment` shows an avatar with the `user` icon, built from `username`.
- Pass any icon type that `EuiIcon` supports to `timelineAvatar` to show the icon in a `subdued` avatar. Use this option for system updates.
- Pass an `EuiAvatar` to `timelineAvatar` to customize the avatar further.

<!-- eui-story id="display-euicomment-euicomment--timeline-avatars" label="EuiComment timeline avatars" height="172" -->

### Actions

Use `actions` for actions that users perform on a comment, such as editing, deleting, sharing and copying. They show right of the metadata in the comment header. You can pass one element or an array.

Use `EuiButtonIcon` to trigger an action. When there are several actions, group them in a nested menu: an `EuiContextMenu` inside an `EuiPopover`. The example below does this.

<!-- eui-story id="display-euicomment-euicomment--documentation-actions" label="EuiComment actions" height="340" -->

To show more detail about an event, open an `EuiFlyout` from an action.

## Guidelines

### Accessibility

:::{accessibility}
Always set `timelineAvatarAriaLabel` for every `EuiComment`, with or without a `timelineAvatar`.
:::

Set `eventIconAriaLabel` when you set `eventIcon`. Without it, the icon is treated as decorative.

## API

<!-- eui-api definitions="EuiComment:comment_list/comment" -->

`EuiCommentEvent` renders the comment header and body. Its props (`username`, `event`, `timestamp`, `eventColor`, `eventIcon`, `actions`) are part of `EuiComment`.

## Related guidance

- [Comment list](/docs/components/comment-list/)
- [Avatar](/docs/components/avatar/)
