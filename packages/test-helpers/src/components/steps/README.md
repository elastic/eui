# EuiStepsObject

Playwright Component Object for [EuiSteps](https://eui.elastic.co/docs/components/navigation/steps/).

## Usage

```ts
import { EuiStepsObject } from '@elastic/eui-test-helpers';

const setup = new EuiStepsObject(page, 'mySetupSteps');
expect(await setup.getSteps()).toEqual(['Install', 'Configure', 'Verify']);
expect(await setup.getStatus('Install')).toBe('complete');
await expect(setup.content('Configure')).toContainText('Download');
```

Set `data-test-subj` on `<EuiSteps>`. EUI spreads it onto the wrapper `<div>`, which the component-type guard verifies. Steps are addressed by their exact title.

`getStatus()` reads the accessible text of the step number, where EUI names the status for screen readers. It matches EUI's default English strings, so a custom `EuiI18n` mapping of `euiStepStrings.*` breaks it.

## API

| Member | Description |
|---|---|
| `step(title)` | The step with exactly this title. |
| `content(title)` | The content below the title of the step with exactly this title. |
| `getSteps()` | The titles of all steps, in order. |
| `getStatus(title)` | The status of the step with exactly this title, `null` when it has none. |

## Deliberately excluded

`EuiStepsHorizontal`, its steps are buttons with their own markup and deserve their own object. `EuiSubSteps` is plain content inside a step, assert on it through `content()`. The step number itself is decoration, `getStatus()` reads what it conveys.
