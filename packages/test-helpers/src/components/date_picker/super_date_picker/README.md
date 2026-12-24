# EuiSuperDatePickerObject

Playwright Component Object for [EuiSuperDatePicker](https://eui.elastic.co/docs/components/forms/date-and-time/super-date-picker/).

## Usage

```ts
import { EuiSuperDatePickerObject } from '@elastic/eui-test-helpers';

const timeRange = new EuiSuperDatePickerObject(page, 'timeRange');
await timeRange.setQuickRange('Last 24 hours');
expect(await timeRange.getText()).toBe('Last 24 hours');

await timeRange.setAbsoluteRange('Jan 1, 2025 @ 00:00:00.000', 'Jan 2, 2025 @ 00:00:00.000');
expect(await timeRange.getRange()).toEqual({
  start: 'Jan 1, 2025 @ 00:00:00.000',
  end: 'Jan 2, 2025 @ 00:00:00.000',
});
```

Set `data-test-subj` on `<EuiSuperDatePicker>`. EUI spreads it onto the wrapper `<div>`, which the component-type guard verifies. The quick select and date popovers render in portals, so the object looks them up on the page. Absolute dates are typed and read in the picker's `dateFormat`.

## API

| Member | Description |
|---|---|
| `quickMenuButton` | The calendar button that opens the quick select popover. |
| `quickMenu` | The quick select popover panel. Present only while open. |
| `showDatesButton` | The pretty duration button. Absent once the start and end buttons are shown. |
| `startButton` | The start date button. Absent while the pretty duration is shown. |
| `endButton` | The end date button. Absent while the pretty duration is shown. |
| `applyButton` | The "Update" or "Refresh" button. Absent when `showUpdateButton` is false. |
| `getText()` | The displayed range: the pretty duration, or start and end joined by an arrow. |
| `getRange()` | The start and end as displayed. Swaps the pretty duration for the two date buttons first. |
| `needsUpdating()` | Whether a chosen range still waits for the update button. |
| `openQuickMenu()` | Opens the quick select popover. |
| `setQuickRange(label)` | Applies a commonly used range by its label. |
| `setAbsoluteRange(start, end)` | Types an absolute start and end and presses the update button when there is one. |
| `refresh()` | Presses the "Update" or "Refresh" button. |

## Deliberately excluded

Relative dates, the quick select form ("Last 3 hours" typed in the popover), recently used ranges and auto refresh. `selectors.superDatePicker` exposes the date tab and auto refresh test subjects. The quick select form and recently used ranges have none, use role queries inside `quickMenu` for them. `EuiAutoRefresh` deserves its own object.
