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

<!-- eui-do id="forms-euiradiogroup--short-labels" text="Use one to two descriptive words." height="136" -->
<!-- eui-dont id="forms-euiradiogroup--repeated-word-labels" text="Repeat the same words. They make labels difficult to scan." height="136" -->

#### Positive and active wording

Tell users what happens when the option is selected. Don't use negatives, which are unnatural and confusing.

<!-- eui-do id="forms-euiradiogroup--positive-labels" text="Tell users what happens when the selection control is on." height="80" -->
<!-- eui-dont id="forms-euiradiogroup--negative-labels" text="Use negatives. They're unnatural and confusing." height="80" -->

#### Sentence case

Capitalize the first word only. Sentence case is easier to read, and title case can feel more cluttered.

<!-- eui-do id="forms-euiradiogroup--sentence-case-labels" text="Sentence case makes titles easier to read." height="136" -->
<!-- eui-dont id="forms-euiradiogroup--title-case-labels" text="Title case can feel more cluttered." height="136" -->

#### Consistent structure

Use the same label structure for all options in a group. Use sentences only or fragments only.

<!-- eui-do id="forms-euiradiogroup--fragment-labels" text="Use sentences only or fragments only." height="104" -->
<!-- eui-dont id="forms-euiradiogroup--mixed-structure-labels" text="Mix label structure within the same group of options." height="104" -->

Start all labels with a verb, all with a noun, or all with a number. Don't use ending punctuation.

<!-- eui-do id="forms-euiradiogroup--number-labels" text="Start all with a verb, all with a noun, or all with a number." height="132" -->
<!-- eui-dont id="forms-euiradiogroup--ending-punctuation-labels" text="Use ending punctuation. Exception: Question marks can be used if they add clarity." height="132" -->

### Legends

For groups of options, add a legend that gives meaning to the options. The legend appears like a title.

Use a noun that describes the choice to make.

<!-- eui-do id="forms-euiradiogroup--noun-legend" text="Use nouns that describe the choices to make." height="104" -->
<!-- eui-dont id="forms-euiradiogroup--instruction-legend" text="Repeat choices or use the title as instructions." height="104" -->

## API

<!-- eui-api definitions="EuiRadioGroup:form/radio/radio_group" -->

## Related guidance

- [Radio](/docs/components/radio/)
- [Checkbox group](/docs/components/checkbox-group/)
- [Selection component comparison](/docs/patterns/selection-controls/)
