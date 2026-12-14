---
title: Steps
description: 'A numbered list of steps that must be done in order.'
docs_path: steps
---

# Steps

`EuiSteps` shows procedural content as a numbered list. Use it for instructions that must be done in a set order.

<!-- eui-story id="navigation-euisteps-euisteps--documentation" label="EuiSteps" height="260" controls="firstStepNumber,titleSize" -->

## Types

`EuiSteps` is for one list of steps. Use [steps horizontal](/docs/components/steps-horizontal/) when a form or setup is split into pages.

## Usage

### Steps

Pass `steps`: an array of objects with a `title` and `children`. Wrap nested steps, such as an `<ol>`, in `EuiSubSteps`. The example below nests a list of steps in the first step.

<!-- eui-story id="navigation-euisteps-euisteps--documentation-sub-steps" label="EuiSteps nested" height="352" -->

### Numbering

Numbering starts at `1`. Set `firstStepNumber` to continue numbering after a break in the content.

### Headings and title size

Set `headingElement` to the heading tag for step titles, such as `h2`. The default is `p`.

Set `titleSize` on `EuiSteps` or on a single step. A step's `titleSize` overrides the value on `EuiSteps`. `titleSize="xxs"` affects only the step indicator, not the title.

### Status

Set `status` on a step to change its number. Options are `incomplete`, `complete`, `warning`, `danger`, `disabled` and `loading`.

## API

<!-- eui-api definitions="EuiSteps:steps/steps,EuiStep:steps/step,EuiStepNumber:steps/step_number,EuiSubSteps:steps/sub_steps" -->

## Related guidance

- [Steps horizontal](/docs/components/steps-horizontal/)
