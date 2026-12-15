---
title: Radio group
description: 'A group of radio buttons generated from an array of options.'
docs_path: radio-group
---

# Radio group

`EuiRadioGroup` generates a group of radios from `options`. Use it to let users choose one option out of a small list.

<!-- eui-story id="forms-euiradiogroup--basic" label="EuiRadioGroup" height="132" controls="compressed,disabled" -->

## Types

`EuiRadioGroup` generates the radios from an array of `options`. To build one radio yourself, use [radio](/docs/components/radio/). Radios suit a short list of options. For longer lists, use a [dropdown selection component](/docs/patterns/selection-controls/).

## Usage

### Options and selection

Pass `options`, each with an `id` and a `label`. Pass one `name` to define the group. Pass the selected ID as `idSelected`. `onChange` receives the ID and `value` of the chosen option.

### Legend

When the labels of the individual radios don't describe the group on their own, pass a `legend`.

### Spacing and disabled options

Use `compressed` to tighten the spacing between rows. `disabled` applies to all radios. Set it on an option to disable one.

<!-- eui-story id="forms-euiradiogroup--with-disabled-option" label="EuiRadioGroup with a disabled option" height="132" -->

## Guidelines

### Labels

Make labels succinct, short and descriptive, so users can scan the options.

#### Short labels

Use one or two descriptive words. Don't repeat the same words in every label, because that makes the labels hard to scan.

- Do: "Canceled", "In progress", "On hold", "Resolved".
- Don't: "Case is canceled", "Case is in progress", "Case is on hold", "Case is resolved".

#### Positive and active wording

Tell users what happens when the option is selected. Don't use negatives, which are unnatural and confusing.

- Do: "Use logs", "Use metrics".
- Don't: "Do not include logs", "Do not include metrics".

#### Sentence case

Capitalize the first word only. Sentence case is easier to read, and title case can feel more cluttered.

- Do: "Read access", "Write access".
- Don't: "Read Access", "Write Access".

#### Consistent structure

Use the same label structure for all options in a group.

- Use sentences only or fragments only. Don't mix them, like "Use Logs" with "Metric".
- Start all labels with a verb, all with a noun, or all with a number, like "1 zone", "2 zones", "3 zones".
- Don't use ending punctuation, like "2 zones.". Question marks can be used if they add clarity.

### Legends

For groups of options, add a legend that gives meaning to the options. The legend appears like a title.

Use a noun that describes the choice to make, like "Data to ship" for the options "Logs" and "Metrics". Don't repeat the choices or use the title as an instruction.

## API

<!-- eui-api definitions="EuiRadioGroup:form/radio/radio_group" -->

## Related guidance

- [Radio](/docs/components/radio/)
- [Checkbox group](/docs/components/checkbox-group/)
- [Selection component comparison](/docs/patterns/selection-controls/)
