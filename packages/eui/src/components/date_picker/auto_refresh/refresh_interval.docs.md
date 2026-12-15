---
title: Refresh interval
description: 'Form inputs to set a refresh interval and pause or resume it.'
docs_path: refresh-interval
---

# Refresh interval

`EuiRefreshInterval` renders only the form inputs for a refresh interval. Use it when you need more control than `EuiAutoRefresh` or `EuiAutoRefreshButton` give.

<!-- eui-story id="forms-euirefreshinterval--basic" label="EuiRefreshInterval" height="60" -->

## Types

Use [Auto refresh](/docs/components/auto-refresh/) for the full field and popover, or [Auto refresh button](/docs/components/auto-refresh-button/) for a compact button.

## Usage

### State

It is paused by default (`isPaused`). `refreshInterval` is in milliseconds. Keep both in state and update them in `onRefreshChange`.

### Forms

Wrap it in `EuiFormRow` when you place it in a form.

<!-- eui-story id="forms-euirefreshinterval--in-form-row" label="EuiRefreshInterval in a form row" height="80" -->

### Units

`minInterval` sets the smallest allowed interval. `intervalUnits` fixes the unit instead of rounding up.

<!-- eui-story id="forms-euirefreshinterval--fixed-unit-and-minimum" label="EuiRefreshInterval minimum and fixed unit" height="60" -->

## API

<!-- eui-api definitions="EuiRefreshInterval:date_picker/auto_refresh/refresh_interval" -->

## Related guidance

- [Auto refresh](/docs/components/auto-refresh/)
- [Auto refresh button](/docs/components/auto-refresh-button/)
