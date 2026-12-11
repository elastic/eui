---
title: Button
description: 'The main action control. Choose by how prominent the action is, and label and state it accessibly.'
docs_path: button
---

# Button

`EuiButton` is for primary and secondary actions. Pick it by how prominent the action is, not by looks. Use `fill` for the one highest-priority action in a region.

<!-- eui-story id="navigation-euibutton--documentation" label="EuiButton" height="68" -->

## Usage

- Set `isLoading` while the action runs. Keep the width and block repeat submits.
- Disabled buttons can't be focused. Explain unavailable actions in nearby text. Use `hasAriaDisabled` only when the button must stay focusable.
- To navigate, use `EuiLink`. Don't use a button for navigation.

## Guidelines

- Use one filled button per form, modal or section.
- Put the primary action last in a left-to-right group.
- Use danger styling only for actions that can lose data.
- Start labels with a specific verb: "Save changes", "Delete connector".
- Keep labels short. Don't repeat an adjacent heading or icon.
- Use full-width buttons only when the layout needs it, usually on narrow screens.

## API

<!-- eui-api definitions="EuiButton:button/button" -->

## Related guidance

- [Button empty](/docs/components/button-empty/)
- [Button icon](/docs/components/button-icon/)
- [Link](/docs/components/link/)
- [Save buttons](/docs/patterns/save-buttons/)
