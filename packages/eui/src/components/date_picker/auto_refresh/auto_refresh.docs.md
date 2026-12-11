---
title: Auto refresh
description: 'A field and popover to configure an automatic refresh interval.'
docs_path: auto-refresh
---

# Auto refresh

`EuiAutoRefresh` is the refresh configuration used by `EuiSuperDatePicker`. It only provides the UI. You keep the refresh counter and run the refresh yourself.

<!-- eui-story id="forms-euiautorefresh-euiautorefresh--documentation" label="EuiAutoRefresh" height="320" -->

## Usage

- It is paused by default (`isPaused`). `refreshInterval` is in milliseconds.
- Keep `isPaused` and `refreshInterval` in state and update them in `onRefreshChange`. It passes back `isPaused`, `refreshInterval` and `intervalUnits`.
- Units round up to the next largest unit (90 seconds becomes 2m). Set `intervalUnits` to control the unit.
- `minInterval` sets the smallest allowed interval in milliseconds.
- The input is `readOnly` by default because the popover form sets the value.

## Guidelines

- For a compact version, use [Auto refresh button](/docs/components/auto-refresh-button/).
- For only the form inputs, use [Refresh interval](/docs/components/refresh-interval/).

## API

<!-- eui-api definitions="EuiAutoRefresh:date_picker/auto_refresh/auto_refresh" -->

## Related guidance

- [Auto refresh button](/docs/components/auto-refresh-button/)
- [Refresh interval](/docs/components/refresh-interval/)
- [Super date picker](/docs/components/super-date-picker/)
