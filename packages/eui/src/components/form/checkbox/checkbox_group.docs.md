---
title: Checkbox group
description: 'A group of checkboxes generated from an array of options.'
docs_path: checkbox-group
---

# Checkbox group

`EuiCheckboxGroup` generates a group of checkboxes from `options`. Use it to let users select several options from a small list.

<!-- eui-story id="forms-euicheckboxgroup--basic" label="EuiCheckboxGroup" height="132" controls="compressed,disabled" -->

## Types

`EuiCheckboxGroup` generates a group of checkboxes from an array of `options`. To build one checkbox yourself, use [checkbox](/docs/components/checkbox/). Checkboxes suit a small list of options. For longer lists, use a [dropdown selection component](/docs/patterns/selection-controls/), and to switch a setting on or off, use a [switch](/docs/components/switch/).

## Usage

### Options and selection

Pass an array of `options` with an `id` and a `label` for each object. Use `idToSelectedMap` to indicate the IDs of the selected items. `onChange` receives the ID of the option that was toggled. For more details on which selection component to use, see the [selection component comparison](/docs/patterns/selection-controls/).

### Legend

When the individual labels of the checkboxes do not provide a sufficient description, pass a `legend` to the group.

### Spacing and disabled state

Use `compressed` to tighten the spacing between checkbox rows. `disabled` applies to all checkboxes. Set it on an option to disable only that one.

<!-- eui-story id="forms-euicheckboxgroup--with-disabled-option" label="EuiCheckboxGroup disabled option" height="132" -->

## Guidelines

### Labels

Make labels succinct, short and descriptive, so users can quickly scan the available options. These label guidelines also apply to a single [checkbox](/docs/components/checkbox/).

#### Short labels

Use one or two descriptive words. Don't repeat the same words in every label, because that makes the labels hard to scan.

<!-- eui-do id="forms-euicheckboxgroup--short-labels" text="Use one to two descriptive words." height="136" -->
<!-- eui-dont id="forms-euicheckboxgroup--repeated-word-labels" text="Repeat the same words. They make labels difficult to scan." height="136" -->

#### Positive and active wording

Tell users what happens when the selection control is on. Don't use negatives, which are unnatural and confusing.

<!-- eui-do id="forms-euicheckboxgroup--positive-labels" text="Tell users what happens when the selection control is on." height="80" -->
<!-- eui-dont id="forms-euicheckboxgroup--negative-labels" text="Use negatives. They're unnatural and confusing." height="80" -->

#### Sentence case

Capitalize the first word only. Sentence case makes labels easier to read, and title case can feel more cluttered.

<!-- eui-do id="forms-euicheckboxgroup--sentence-case-labels" text="Sentence case makes titles easier to read." height="136" -->
<!-- eui-dont id="forms-euicheckboxgroup--title-case-labels" text="Title case can feel more cluttered." height="136" -->

#### Consistent structure

Use the same label structure for all options in a group. Use sentences only or fragments only.

<!-- eui-do id="forms-euicheckboxgroup--fragment-labels" text="Use sentences only or fragments only." height="104" -->
<!-- eui-dont id="forms-euicheckboxgroup--mixed-structure-labels" text="Mix label structure within the same group of options." height="104" -->

Start all labels with a verb, all with a noun, or all with a number. Don't use ending punctuation.

<!-- eui-do id="forms-euicheckboxgroup--number-labels" text="Start all with a verb, all with a noun, or all with a number." height="132" -->
<!-- eui-dont id="forms-euicheckboxgroup--ending-punctuation-labels" text="Use ending punctuation. Exception: Question marks can be used if they add clarity." height="132" -->

### Legends

For groups of options, add a legend that gives meaning to the options. The legend appears like a title.

Use a noun that describes the choice to make.

<!-- eui-do id="forms-euicheckboxgroup--noun-legend" text="Use nouns that describe the choices to make." height="104" -->
<!-- eui-dont id="forms-euicheckboxgroup--instruction-legend" text="Repeat choices or use the title as instructions." height="104" -->

## API

<!-- eui-api definitions="EuiCheckboxGroup:form/checkbox/checkbox_group" -->

## Related guidance

- [Checkbox](/docs/components/checkbox/)
- [Radio group](/docs/components/radio-group/)
- [Selection component comparison](/docs/patterns/selection-controls/)
