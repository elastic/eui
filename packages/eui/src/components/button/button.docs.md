---
title: Button
description: 'The main action control. Choose by how prominent the action is, and label and state it accessibly.'
docs_path: button
---

# Button

`EuiButton` is for primary and secondary actions. Pick it by how prominent the action is, not by looks. Use `fill` for the one highest-priority action in a region.

<!-- eui-story id="navigation-euibutton--documentation" label="EuiButton" height="68" controls="fill,color,size,isLoading" -->

## Types

`EuiButton` is the default button for primary and secondary actions. Its prominence comes from props: `fill` makes it solid, and `color` sets its meaning.

Use [button empty](/docs/components/button-empty/) for low-prominence actions and [button icon](/docs/components/button-icon/) when an icon alone is clear enough.

## Usage

### Choosing prominence

Use `fill` for the single most important action in a region, such as one per form, modal or section. In a left-to-right group, put it last. Use danger styling only for actions that can lose data.

### Loading and disabled states

While the action runs, set `isLoading`. The button keeps its width and blocks repeat submits.

A disabled button can't be focused, so users can't discover why it is unavailable. Explain it in nearby text. If the button must stay focusable, use `hasAriaDisabled`.

### Navigation

A button runs an action. To navigate, use `EuiLink`.

## Guidelines

### Button labels

Start with a specific verb: "Save changes", "Delete connector". Keep it short and don't repeat an adjacent heading or icon.

## API

<!-- eui-api definitions="EuiButton:button/button" -->

## Related guidance

- [Button empty](/docs/components/button-empty/)
- [Button icon](/docs/components/button-icon/)
- [Link](/docs/components/link/)
- [Save buttons](/docs/patterns/save-buttons/)
