# EuiDatePickerObject

Playwright Component Object for [EuiDatePicker](https://eui.elastic.co/docs/components/forms/date-and-time/date-picker/).

## Usage

```ts
import { EuiDatePickerObject } from '@elastic/eui-test-helpers';

const dueDate = new EuiDatePickerObject(page, 'dueDate');
await dueDate.setDate('04/20/2024');
expect(await dueDate.getDate()).toBe('04/20/2024');
```

Set `data-test-subj` on `<EuiDatePicker>`. EUI spreads it onto the wrapper `<span>`, which the component-type guard verifies, and derives `<testSubj>-input`, `<testSubj>-popover` and `<testSubj>-clear` for the parts. Dates are typed and read in the picker's `dateFormat`.

## API

| Member | Description |
|---|---|
| `input` | The text input showing the formatted date. |
| `popover` | The calendar popover. Present only while open. |
| `clearButton` | The clear button. Present only with a value and an `onClear` handler. |
| `getDate()` | The formatted date in the input, empty when nothing is selected. |
| `setDate(text)` | Types a date in the input's `dateFormat`, commits it and closes the calendar. |
| `clear()` | Clears the selection through the clear button. |
| `isOpen()` | Whether the calendar popover is open. |

## Deliberately excluded

Clicking days, months or times in the calendar. Typing the date is faster and independent of the calendar layout. For calendar interactions use `popover` with role queries. `EuiDatePickerRange` is not supported. It renders control-only date pickers without the wrapper this object locates and rewrites their test subjects.
