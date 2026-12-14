---
title: Steps horizontal
description: 'A horizontal row of steps that shows progress through a task split into pages.'
docs_path: steps-horizontal
---

# Steps horizontal

`EuiStepsHorizontal` shows progress through a form or setup flow split into multiple pages. Each step is one page.

<!-- eui-story id="navigation-euisteps-euistepshorizontal--documentation" label="EuiStepsHorizontal" height="132" width="768" controls="size" -->

## Usage

### Steps

Each step needs an `onClick`. Steps are buttons. Pass `aria-label` on a step to replace its generated label.

### Progress

Set `status` on each step to show progress. The default is `incomplete`. The filled style is reserved for `current`.

Set `disabled` on a step to disable it. This overrides `status`.

### Size

Set `size` to `xs`, `s` or `m` to change the step circles. The default is `m`.

## Guidelines

Use it only when the form or setup can be split into pages.

## API

<!-- eui-api definitions="EuiStepsHorizontal:steps/steps_horizontal,EuiStepHorizontal:steps/step_horizontal" -->

## Related guidance

- [Steps](/docs/components/steps/)
