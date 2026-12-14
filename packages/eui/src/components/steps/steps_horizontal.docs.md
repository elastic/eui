---
title: Steps horizontal
description: 'A horizontal row of steps that shows progress through a task split into pages.'
docs_path: steps-horizontal
---

# Steps horizontal

`EuiStepsHorizontal` shows progress through a form or setup flow split into multiple pages. Each step is one page.

<!-- eui-story id="navigation-euisteps-euistepshorizontal--documentation" label="EuiStepsHorizontal" height="132" width="768" controls="size" -->

## Types

`EuiStepsHorizontal` shows progress through a flow split into pages. For a single list of instructions, use [steps](/docs/components/steps/).

## Usage

### Steps

Pass `steps`: an array of objects with a `title` and an `onClick`. Each step should match one page of form elements. Steps are buttons. Pass `aria-label` on a step to replace its generated label. A long title wraps to the next line.

### Progress

Set `status` on each step to show the user's progress: `incomplete`, `current`, `complete`, `warning`, `danger`, `disabled` or `loading`. The default is `incomplete`. The default filled style is reserved for `current`.

Set `disabled` on a step to disable it. This overrides `status`.

### Size

Set `size` to `xs`, `s` or `m` to make the step circles smaller. The default is `m`.

## Guidelines

### When to use

Use it only when the form or setup instructions can and should be split into multiple pages. Give each page one step and update `status` as the user moves through them.

## API

<!-- eui-api definitions="EuiStepsHorizontal:steps/steps_horizontal,EuiStepHorizontal:steps/step_horizontal" -->

## Related guidance

- [Steps](/docs/components/steps/)
