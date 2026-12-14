---
title: Comment list
description: 'A timeline of comments or logged actions performed by a user or the system.'
docs_path: comment-list
---

# Comment list

`EuiCommentList` is a timeline built on `EuiTimeline`. Use it to show comments or actions that a user or the system performed.

<!-- eui-story id="display-euicomment-euicommentlist--documentation" label="EuiCommentList" height="151" controls="gutterSize" -->

## Usage

### Content

Pass an array to `comments`, or render `EuiComment` children.

Set `gutterSize` to change the space between comments.

### Comment forms

For a comment form, place an `EuiMarkdownEditor` in an `EuiComment`. Render posted text with `EuiMarkdownFormat`.

While a comment posts, set the editor to `readOnly` and the submit button to `isLoading`.

## Guidelines

### Accessibility

:::{accessibility}
Give the list an `aria-label`, or point `aria-labelledby` at an external label.
:::

## API

<!-- eui-api definitions="EuiCommentList:comment_list/comment_list" -->

## Related guidance

- [Comment](/docs/components/comment/)
- [Timeline](/docs/components/timeline/)
