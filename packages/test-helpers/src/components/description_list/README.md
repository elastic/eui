# EuiDescriptionListObject

Playwright Component Object for [EuiDescriptionList](https://eui.elastic.co/docs/components/display/description-list/).

## Usage

```ts
import { EuiDescriptionListObject } from '@elastic/eui-test-helpers';

const details = new EuiDescriptionListObject(page, 'ruleDetails');
expect(await details.getEntries()).toEqual([
  { title: 'Name', description: 'CPU usage' },
  { title: 'Status', description: 'Enabled' },
]);
expect(await details.getDescription('Status')).toBe('Enabled');
await expect(details.description('Name')).toContainText('CPU');
```

Set `data-test-subj` on `<EuiDescriptionList>`. EUI spreads it onto the `<dl>`, which the component-type guard verifies. Entries are addressed by their exact title. Works for both `listItems` and children written as `EuiDescriptionListTitle` and `EuiDescriptionListDescription` pairs.

## API

| Member | Description |
|---|---|
| `description(title)` | The `<dd>` that follows the `<dt>` with exactly this title. |
| `getDescription(title)` | The text of that `<dd>`. |
| `getEntries()` | All title and description pairs, in order. |

## Deliberately excluded

`type`, `align` and `compressed` are layout only. A `<dt>` with several `<dd>` is not an EUI pattern, `description(title)` returns the first one.
