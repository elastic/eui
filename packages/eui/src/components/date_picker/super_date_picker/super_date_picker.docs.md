---
title: Super date picker
description: 'Pick an absolute or relative time range, with quick select and auto refresh.'
docs_path: super-date-picker
---

# Super date picker

`EuiSuperDatePicker` is a date range picker for absolute and relative dates. Its quick select menu has commonly used ranges, recently used ranges and auto refresh.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--basic" label="EuiSuperDatePicker" height="360" width="768" controls="compressed,isQuickSelectOnly,width" -->

## Usage

### Time values

Pass `start` and `end` as strings, either in datemath format (`now`, `now-15m`, `now-15m/m`) or as an absolute date in the format `YYYY-MM-DDTHH:mm:ss.SSSZ`. Convert them to moment objects with [datemath](https://github.com/elastic/datemath-js). Pass `roundUp: true` when you parse `end`. `dateMath.parse` is inconsistent with strings it cannot parse: it sometimes returns `undefined` and sometimes an invalid moment, so check `isValid()` before use.

### Update button

Interactions with Quick select, Commonly used and Recently used date ranges call `onTimeChange` right away. They set both `start` and `end` in a single event.

Interactions with the Absolute, Relative and Now tabs do not call `onTimeChange`. It is called when the user clicks the Update button. This lets users set both `start` and `end` before `onTimeChange` runs. Set `showUpdateButton` to `false` to call `onTimeChange` for every `start` and `end` change instead.

#### More configurations

Instead of hiding the update button completely, reduce it to an icon with `showUpdateButton="iconOnly"`. Configure the button further with `updateButtonProps`, for example `fill: false`.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--update-button" label="EuiSuperDatePicker update button" height="360" width="768" controls="showUpdateButton" -->

### Quick select panels

The quick select menu gives users single-click options in these panels:

- `commonlyUsedRanges`: a default set of common date ranges is provided. Pass this prop to override it.
- `recentlyUsedRanges`: store the time ranges users submitted before and pass them back with this prop. Limit the list to around 10 items.
- `customQuickSelectPanels`: an array of panel objects as `{ title: string, content: ReactElement }`. The `content` element receives an `applyTime` prop that applies a `{ start, end }` range.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--quick-select-panels" label="EuiSuperDatePicker quick select panels" height="360" width="768" -->

#### Custom rendering

`customQuickSelectRender` receives the default panels (`quickSelect`, `commonlyUsedRanges`, `recentlyUsedRanges`, `refreshInterval` and `customQuickSelectPanels`) as arguments. Use it to reorder panels, omit some of them or pass your own fully custom content.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--custom-quick-select-render" label="EuiSuperDatePicker custom quick select rendering" height="360" width="768" -->

### Quick select only

`isQuickSelectOnly` reduces the component to just the quick select button and its dropdown. Show the selected period elsewhere in your interface.

### Sizing

`width` is `restricted` by default. That sets a reasonable max width needed to show the full start and end date strings. Set `width` to:

- `full` to expand to 100% of the parent.
- `auto` to grow and shrink with the content.

`compressed` is also supported, like other form controls.

### Auto refresh

Pass a callback to `onRefreshChange` to show the `refreshInterval` configuration UI in the quick select menu. You keep the refresh counter and handle `onRefresh`. The example stores the refresh settings and counts refreshes.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--auto-refresh" label="EuiSuperDatePicker auto refresh" height="360" width="768" -->

Set `isAutoRefreshOnly` to `true` to limit the component to the auto refresh content. This is useful when there is no time data but you still want auto refresh settings.

It is still the full `EuiSuperDatePicker`, so it requires other props the refresh-only UI may not need. In that case use [Auto refresh](/docs/components/auto-refresh/) directly. You then manage the refresh counter yourself.

### Time window buttons

`showTimeWindowButtons` shows a button group next to the main control to change the time range. The buttons shift the time window forward or backward and zoom it in or out.

Zooming expands or shrinks the time window by 50% by default. Change it with a configuration object, for example `showTimeWindowButtons={{ zoomFactor: 0.25 }}`.

The "Zoom in" button is hidden by default. Show it with `showTimeWindowButtons={{ showZoomIn: true }}`.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--with-time-window-buttons" label="EuiSuperDatePicker time window buttons" height="84" width="768" -->

### Elastic pattern with KQL

Lay out `EuiSuperDatePicker` next to Elastic's KQL search bar with [EuiSearchBar](/docs/components/search-bar/) in a flex group. Set `isQuickSelectOnly` on the date picker while the search bar is focused, so it shrinks to fit.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--search-bar-pattern" label="EuiSuperDatePicker with search bar" height="360" width="768" -->

### Locale

Use `locale`, `timeFormat` and `dateFormat` for locale formatting. `dateFormat` takes any `moment()` notation. See [Date format by country](https://en.wikipedia.org/wiki/Date_format_by_country) for examples.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--with-locale" label="EuiSuperDatePicker locale" height="360" width="768" -->

:::{warning}
Moment tries to load the locale on demand when it is used. Bundlers that do not support dynamic require statements must import the locale explicitly, for example `import 'moment/locale/zh-cn'`.
:::

### Time zone display

To show time zone information in the popovers, pass the time zone name in `timeZoneDisplayProps`, for example `timeZoneDisplayProps={{ timeZone: 'America/Los_Angeles' }}`.

Add custom content to the time zone information with the `customRender` render function in `timeZoneDisplayProps`.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--with-time-zone-display" label="EuiSuperDatePicker time zone display" height="360" width="768" -->

:::{note} Time zone display is informational only
It does not change how the component handles dates internally.
:::

### Restricted range

To limit the range users can choose from, use `minDate` and `maxDate`. When users update the date inputs for `start` and `end`, they get immediate feedback on which range values are allowed.

<!-- eui-story id="forms-euisuperdatepicker-euisuperdatepicker--min-and-max-date" label="EuiSuperDatePicker restricted range" height="360" width="768" -->

## API

<!-- eui-api definitions="EuiSuperDatePicker:date_picker/super_date_picker/super_date_picker" -->

## Related guidance

- [Auto refresh](/docs/components/auto-refresh/)
- [Date picker](/docs/components/date-picker/)
- [Date picker range](/docs/components/date-picker-range/)
