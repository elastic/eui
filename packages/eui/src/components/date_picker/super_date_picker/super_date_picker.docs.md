---
title: Super date picker
description: 'Pick an absolute or relative time range, with quick select and auto refresh.'
docs_path: super-date-picker
---

# Super date picker

`EuiSuperDatePicker` is a date range picker for absolute and relative dates. Its quick select menu has commonly used ranges, recently used ranges and auto refresh.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--documentation" label="EuiSuperDatePicker" height="360" width="768" controls="compressed,isQuickSelectOnly,width" -->

## Usage

### Time values

Pass `start` and `end` as datemath strings (`now`, `now-15m`, `now-15m/m`) or absolute dates (`YYYY-MM-DDTHH:mm:ss.SSSZ`). Parse them with [datemath](https://github.com/elastic/datemath-js). Parse `end` with `roundUp: true`. `dateMath.parse` can return `undefined` or an invalid moment, so check `isValid()` before use.

### When `onTimeChange` runs

Quick select, commonly used and recently used ranges call `onTimeChange` right away. They set `start` and `end` together. The Absolute, Relative and Now tabs call `onTimeChange` when the user clicks Update.

To call `onTimeChange` on every change, set `showUpdateButton` to `false`. Use `"iconOnly"` for a smaller button. Style the button with `updateButtonProps`.

### Quick select panels

`commonlyUsedRanges` overrides the default ranges. `recentlyUsedRanges` is a list you store and pass back. `customQuickSelectPanels` adds panels. `customQuickSelectRender` receives the default panels, so you can reorder, omit or replace them.

### Auto refresh

Pass `onRefreshChange` to show the auto refresh settings in quick select. You keep the refresh counter and handle `onRefresh`. The example below stores the refresh settings and counts refreshes.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--documentation-auto-refresh" label="EuiSuperDatePicker auto refresh" height="360" width="768" -->

`isAutoRefreshOnly` limits the component to auto refresh content. To skip the other required props, use [Auto refresh](/docs/components/auto-refresh/) instead.

### Quick select only

`isQuickSelectOnly` shows only the quick select button. Show the selected period elsewhere.

### Time window buttons

`showTimeWindowButtons` adds buttons to shift and zoom the range. Zoom changes the range by 50% by default. Set `zoomFactor` to change it. The zoom in button is hidden unless `showZoomIn` is `true`.

### Width

`width` is `restricted` (default), `full` or `auto`. `compressed` is supported.

### Formatting and time zones

Use `locale`, `dateFormat` and `timeFormat` for formatting. `dateFormat` takes `moment` notation.

:::{warning}
Moment loads locales on demand. Import the moment locale if your bundler cannot load it on demand, for example `import 'moment/locale/zh-cn'`.
:::

To show a time zone in the popovers, set `timeZoneDisplayProps`, for example `{ timeZone: 'America/Los_Angeles' }`. Add extra content with its `customRender`.

:::{note} Time zone display is informational only
The time zone display does not change how the component handles dates internally.
:::

### Limits

Limit the selectable range with `minDate` and `maxDate`.

## API

<!-- eui-api definitions="EuiSuperDatePicker:date_picker/super_date_picker/super_date_picker" -->

## Related guidance

- [Auto refresh](/docs/components/auto-refresh/)
- [Date picker](/docs/components/date-picker/)
- [Date picker range](/docs/components/date-picker-range/)
