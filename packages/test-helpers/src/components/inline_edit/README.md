# EuiInlineEditObject

Playwright Component Object for [EuiInlineEditText and EuiInlineEditTitle](https://eui.elastic.co/docs/components/forms/text/inline-edit/).

## Usage

```ts
import { EuiInlineEditObject } from '@elastic/eui-test-helpers';

const name = new EuiInlineEditObject(page, 'dashboardTitle');
expect(await name.getText()).toBe('My dashboard');
await name.edit('Renamed dashboard');
expect(await name.getText()).toBe('Renamed dashboard');
```

Set `data-test-subj` on `<EuiInlineEditText>` or `<EuiInlineEditTitle>`. EUI spreads it onto the wrapper `<div>`, which the component-type guard verifies. Both variants render the same read mode button and edit mode form, so one object covers them.

## API

| Member | Description |
|---|---|
| `readModeButton` | The read mode button showing the value. Absent while editing. |
| `input` | The edit mode text input, located by role so an `editModeProps.inputProps` test subject override still works. Absent in read mode. |
| `saveButton` | The edit mode save button. |
| `cancelButton` | The edit mode cancel button. |
| `isEditing()` | Whether the input is shown instead of the read mode button. |
| `getText()` | The value shown in read mode, or the current input value while editing. |
| `activate()` | Switches to edit mode. No-op when already editing. |
| `edit(text)` | Switches to edit mode, replaces the value and saves. |
| `cancel()` | Discards the pending edit and returns to read mode. |

## Deliberately excluded

`isLoading` and `isInvalid`. The loading state swaps the buttons for skeletons and the invalid state is an `EuiFormRow` error, assert on `saveButton` and the form row text directly. `onSave` returning `false` keeps the input open, `edit()` does not wait for read mode so that case stays observable through `isEditing()`.
