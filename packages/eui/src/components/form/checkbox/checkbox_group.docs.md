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

- Do: "Canceled", "In progress", "On hold", "Resolved".
- Don't: "Case is canceled", "Case is in progress", "Case is on hold", "Case is resolved".

#### Positive and active wording

Tell users what happens when the selection control is on. Don't use negatives, which are unnatural and confusing.

- Do: "Use logs", "Use metrics".
- Don't: "Do not include logs", "Do not include metrics".

#### Sentence case

Capitalize the first word only. Sentence case makes labels easier to read, and title case can feel more cluttered.

- Do: "Read access", "Write access", "Create access", "Delete access".
- Don't: "Read Access", "Write Access", "Create Access", "Delete Access".

#### Consistent structure

Use the same label structure for all options in a group.

- Use sentences only or fragments only. Don't mix them, like "Use Logs" with "Metric".
- Start all labels with a verb, all with a noun, or all with a number, like "1 zone", "2 zones", "3 zones".
- Don't use ending punctuation, like "2 zones.". Question marks can be used if they add clarity.

### Legends

For groups of options, add a legend that gives meaning to the options. The legend appears like a title.

Use a noun that describes the choice to make, like "Data to ship" for the options "Logs" and "Metrics". Don't repeat the choices or use the title as an instruction.

## API

<!-- eui-api definitions="EuiCheckboxGroup:form/checkbox/checkbox_group" -->

## Related guidance

- [Checkbox](/docs/components/checkbox/)
- [Radio group](/docs/components/radio-group/)
- [Selection component comparison](/docs/patterns/selection-controls/)
