---
title: Auto refresh button
description: 'A compact button and popover to configure an automatic refresh interval.'
docs_path: auto-refresh-button
---

# Auto refresh button

`EuiAutoRefreshButton` is the compact version of `EuiAutoRefresh`. It is the button appended to `EuiSuperDatePicker`. It only provides the UI. You keep the refresh counter and run the refresh yourself.

<!-- eui-story id="forms-euiautorefresh-euiautorefreshbutton--documentation" label="EuiAutoRefreshButton" height="320" -->

## Usage

### State

It is paused by default (`isPaused`). `refreshInterval` is in milliseconds. Keep both in state and update them in `onRefreshChange`.

### Size and style

It accepts `EuiButtonEmpty` props such as `size`, `color` and `flush`. Set `shortHand` to reduce the active unit to a single letter for an even smaller button.

## API

<!-- eui-api definitions="EuiAutoRefreshButton:date_picker/auto_refresh/auto_refresh" -->

## Related guidance

- [Auto refresh](/docs/components/auto-refresh/)
- [Refresh interval](/docs/components/refresh-interval/)
- [Super date picker](/docs/components/super-date-picker/)
