---
title: Steps
description: 'A numbered list of steps that must be done in order.'
docs_path: steps
---

# Steps

`EuiSteps` shows procedural content as a numbered list. Use it for instructions that must be done in a set order.

<!-- eui-story id="navigation-euisteps-euisteps--basic" label="EuiSteps" height="260" controls="firstStepNumber,titleSize" -->

## Types

`EuiSteps` is for one list of steps. Use [steps horizontal](/docs/components/steps-horizontal/) when a form or setup is split into pages.

## Usage

### Steps

`EuiSteps` takes `steps`: an array of objects. Each step needs a `title` and `children`. The step number goes up on its own, starting from `firstStepNumber`.

### Numbering

Numbering starts at `1`. Set `firstStepNumber` to continue numbering after any break in the content, for example when two sets of steps are separated by other text.

### Complex steps

A step's `children` can be any content: intro text, a code block, bullet lists or several paragraphs. To call out a set of substeps that are not lines of code, most likely an `<ol>`, wrap the block in `EuiSubSteps`. A step can also hold alternative paths, such as one list of substeps per type of instance, each under its own heading.

<!-- eui-story id="navigation-euisteps-euisteps--nested-steps" label="EuiSteps nested" height="352" -->

### Heading elements

Always set `headingElement` to the heading tag that fits the page outline, for example `h2` under an `h1` page title. Screen reader users navigate by headings, so the levels must stay in order. The default is `p`. The look of the title does not change.

### Conveying status

Set `status` on a step to change the look of its number. Options are `incomplete`, `current`, `complete`, `warning`, `danger`, `disabled` and `loading`. Use it mostly on the final step, when you need to report the result of a final check.

<!-- eui-story id="navigation-euisteps-euisteps--status" label="EuiSteps status" height="376" -->

### Custom title sizes

Set `titleSize` to `m`, `s` (default), `xs` or `xxs`. The `xs` size also makes the step circles smaller. The `xxs` size changes only the step indicator, which becomes an unnumbered marker, and not the title.

Set `titleSize` on `EuiSteps` for all steps or on a single step. A step's `titleSize` overrides the value on `EuiSteps`.

<!-- eui-story id="navigation-euisteps-euisteps--title-sizes" label="EuiSteps title sizes" height="252" -->

## API

<!-- eui-api definitions="EuiSteps:steps/steps,EuiStep:steps/step,EuiStepNumber:steps/step_number,EuiSubSteps:steps/sub_steps" -->

## Related guidance

- [Steps horizontal](/docs/components/steps-horizontal/)
