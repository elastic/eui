---
title: Button empty
description: 'Low-prominence actions that should not compete with a primary or secondary action.'
docs_path: button-empty
---

# Button empty

`EuiButtonEmpty` is for actions that are useful but should not compete with a primary or secondary action, such as cancel, dismiss, refresh and toolbar actions.

<!-- eui-story id="navigation-euibuttonempty--documentation" label="EuiButtonEmpty" height="68" controls="color,isLoading,size" -->

## Usage

### Loading and disabled states

Set `isLoading` while the action runs.

Disabled buttons can't be focused. Use `hasAriaDisabled` only when the button must stay focusable.

## Guidelines

### Priority

Use a filled [Button](/docs/components/button/) for the highest-priority action.

### Labels

Labels and action order follow the [Button](/docs/components/button/) guidelines.

## API

<!-- eui-api definitions="EuiButtonEmpty:button/button_empty/button_empty" -->

## Related guidance

- [Button](/docs/components/button/)
- [Button icon](/docs/components/button-icon/)
