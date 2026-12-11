---
title: Refresh interval
description: 'Form inputs to set a refresh interval and pause or resume it.'
docs_path: refresh-interval
---

# Refresh interval

`EuiRefreshInterval` renders only the form inputs for a refresh interval. Use it when you need more control than `EuiAutoRefresh` or `EuiAutoRefreshButton` give.

<!-- eui-story id="forms-euirefreshinterval--documentation" label="EuiRefreshInterval" height="60" -->

## Usage

- It is paused by default (`isPaused`). `refreshInterval` is in milliseconds.
- Keep `isPaused` and `refreshInterval` in state and update them in `onRefreshChange`.
- Wrap it in `EuiFormRow` when you place it in a form.
- `minInterval` sets the smallest allowed interval. `intervalUnits` fixes the unit instead of rounding up.

## API

<!-- eui-api definitions="EuiRefreshInterval:date_picker/auto_refresh/refresh_interval" -->

## Related guidance

- [Auto refresh](/docs/components/auto-refresh/)
- [Auto refresh button](/docs/components/auto-refresh-button/)
