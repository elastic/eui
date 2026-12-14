---
title: Auto refresh button
description: 'A compact button and popover to configure an automatic refresh interval.'
docs_path: auto-refresh-button
---

# Auto refresh button

`EuiAutoRefreshButton` is the compact version of `EuiAutoRefresh`. It is the button appended to `EuiSuperDatePicker`. It only provides the UI. You keep the refresh counter and run the refresh yourself.

<!-- eui-story id="forms-euiautorefresh-euiautorefreshbutton--documentation" label="EuiAutoRefreshButton" height="320" -->

## Types

`EuiAutoRefreshButton` is the compact version. For the full field and popover, use [Auto refresh](/docs/components/auto-refresh/). For only the form inputs, use [Refresh interval](/docs/components/refresh-interval/).

## Usage

### State

It is paused by default (`isPaused`). `refreshInterval` is in milliseconds. Keep both in state and update them in `onRefreshChange`.

### Size and style

It accepts `EuiButtonEmpty` props such as `size`, `color` and `flush`. The defaults are `size="s"` and `color="text"`.

### Short hand

For an even more compact button, set `shortHand` to reduce the active unit to a single letter.

### Units

Units round up to the next largest unit, so 90 seconds becomes 2m. Set `intervalUnits` to control the unit. `minInterval` sets the smallest allowed interval in milliseconds.

## API

<!-- eui-api definitions="EuiAutoRefreshButton:date_picker/auto_refresh/auto_refresh" -->

## Related guidance

- [Auto refresh](/docs/components/auto-refresh/)
- [Refresh interval](/docs/components/refresh-interval/)
- [Super date picker](/docs/components/super-date-picker/)
