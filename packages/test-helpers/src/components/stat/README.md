# EuiStatObject

Playwright Component Object for [EuiStat](https://eui.elastic.co/docs/components/display/stat/).

## Usage

```ts
import { EuiStatObject } from '@elastic/eui-test-helpers';

const activeAlerts = new EuiStatObject(page, 'activeAlertsStat');
expect(await activeAlerts.getTitle()).toBe('12');
expect(await activeAlerts.getDescription()).toBe('Active');
```

Set `data-test-subj` on `<EuiStat>`. EUI spreads it onto the wrapper `<div>`, which the component-type guard verifies.

## API

| Member | Description |
|---|---|
| `getTitle()` | The big value. `--` while `isLoading`. |
| `getDescription()` | The label next to the value. |

## Deliberately excluded

`isLoading`. EUI replaces the value with `--` and adds an `aria-label`, both of which `getTitle()` already exposes. `titleColor` and `textAlign` are Emotion styles with no stable attribute.
