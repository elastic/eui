---
title: Comment list
description: 'A timeline of comments or logged actions performed by a user or the system.'
docs_path: comment-list
---

# Comment list

`EuiCommentList` is a timeline built on `EuiTimeline`. Use it to show comments or actions that a user or the system performed.

<!-- eui-story id="display-euicomment-euicommentlist--documentation" label="EuiCommentList" height="151" controls="gutterSize" -->

## Usage

### Basic comment list

Pass an array of `EuiComment` props to `comments`, and `EuiCommentList` renders a comment thread. You can also render `EuiComment` elements as children. See [Comment](/docs/components/comment/) for the props of a comment and its types.

Set `gutterSize` to change the vertical space between comments.

### Comment form

For a comment system, add an `EuiComment` with an `EuiMarkdownEditor` as its children. The editor posts the comment text as Markdown. Render each posted comment with an `EuiMarkdownFormat` inside its `EuiComment`, so the Markdown displays correctly.

When posting is asynchronous, set the editor to `readOnly` and the "Add comment" button to `isLoading`. This tells users that the content cannot change while the comment is submitted.

<!-- eui-story id="display-euicomment-euicommentlist--comment-form" label="EuiCommentList comment form" height="375" -->

## Guidelines

### Accessibility

:::{accessibility}
Give the list an `aria-label`, or point `aria-labelledby` at an external label. Set a `timelineAvatarAriaLabel` on every `EuiComment`, with or without a `timelineAvatar`.
:::

## API

<!-- eui-api definitions="EuiCommentList:comment_list/comment_list" -->

## Related guidance

- [Comment](/docs/components/comment/)
- [Timeline](/docs/components/timeline/)
