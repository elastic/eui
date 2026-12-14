---
title: Radio group
description: 'A group of radio buttons generated from an array of options.'
docs_path: radio-group
---

# Radio group

`EuiRadioGroup` generates a group of radios from `options`. Use it to let users choose one option out of a small list.

<!-- eui-story id="forms-euiradiogroup--documentation" label="EuiRadioGroup" height="132" controls="compressed,disabled" -->

## Usage

### Options and selection

Pass `options`, each with an `id` and a `label`. Pass one `name` to define the group. Pass the selected ID as `idSelected`. `onChange` receives the ID and `value` of the chosen option.

### Legend

Add a `legend` when the option labels don't describe the group on their own.

### Spacing and disabled options

Use `compressed` to tighten the spacing between rows. `disabled` applies to all radios. Set it on an option to disable one.

## Guidelines

### Option labels

Keep labels to one or two descriptive words so users can scan them. Don't repeat the same words in every label. Use positive, active wording. Avoid negatives like "Do not include logs". Use sentence case.

Use one label structure in a group: all fragments or all sentences. Start all with a verb, a noun or a number. Don't end labels with punctuation. A question mark is fine if it adds clarity.

### Legend

Make the legend a noun that describes the choice, like "Data to ship". Don't repeat the options or phrase it as an instruction.

## API

<!-- eui-api definitions="EuiRadioGroup:form/radio/radio_group" -->

## Related guidance

- [Radio](/docs/components/radio/)
- [Checkbox group](/docs/components/checkbox-group/)
- [Selection component comparison](/docs/patterns/selection-controls/)
