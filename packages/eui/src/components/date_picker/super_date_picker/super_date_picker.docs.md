---
title: Super date picker
description: 'Pick an absolute or relative time range, with quick select and auto refresh.'
docs_path: super-date-picker
---

# Super date picker

`EuiSuperDatePicker` is a date range picker for absolute and relative dates. Its quick select menu has commonly used ranges, recently used ranges and auto refresh.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--documentation" label="EuiSuperDatePicker" height="360" -->

## Usage

- Pass `start` and `end` as datemath strings (`now`, `now-15m`, `now-15m/m`) or absolute dates (`YYYY-MM-DDTHH:mm:ss.SSSZ`).
- Parse them with [datemath](https://github.com/elastic/datemath-js). Parse `end` with `roundUp: true`.
- `dateMath.parse` can return `undefined` or an invalid moment. Check `isValid()` before use.
- Quick select, commonly used and recently used ranges call `onTimeChange` right away. They set `start` and `end` together.
- The Absolute, Relative and Now tabs call `onTimeChange` when the user clicks Update.
- Set `showUpdateButton` to `false` to call `onTimeChange` on every change. Use `"iconOnly"` for a smaller button. Style it with `updateButtonProps`.
- Quick select panels: `commonlyUsedRanges` overrides the defaults, `recentlyUsedRanges` is a list you store and pass back, `customQuickSelectPanels` adds panels.
- `customQuickSelectRender` receives the default panels so you can reorder, omit or replace them.
- `isQuickSelectOnly` shows only the quick select button. Show the selected period elsewhere.
- Pass `onRefreshChange` to show the auto refresh settings in quick select. You keep the refresh counter. Handle `onRefresh`.
- `isAutoRefreshOnly` limits the component to auto refresh content. To skip the other required props, use `EuiAutoRefresh`.
- `showTimeWindowButtons` adds buttons to shift and zoom the range. Zoom changes the range by 50% by default. Set `zoomFactor` to change it. Zoom in is hidden unless `showZoomIn` is `true`.
- `width` is `restricted` (default), `full` or `auto`. `compressed` is supported.
- Use `locale`, `dateFormat` and `timeFormat` for formatting. `dateFormat` takes `moment` notation. Import the moment locale if your bundler cannot load it on demand, for example `import 'moment/locale/zh-cn'`.
- Show a time zone in the popovers with `timeZoneDisplayProps`, for example `{ timeZone: 'America/Los_Angeles' }`. Add content with its `customRender`.
- Limit the selectable range with `minDate` and `maxDate`.

## API

<!-- eui-api definitions="EuiSuperDatePicker:date_picker/super_date_picker/super_date_picker" -->

## Related guidance

- [Auto refresh](/docs/components/auto-refresh/)
- [Date picker](/docs/components/date-picker/)
- [Date picker range](/docs/components/date-picker-range/)
