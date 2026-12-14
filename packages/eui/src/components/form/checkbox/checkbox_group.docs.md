---
title: Checkbox group
description: 'A group of checkboxes generated from an array of options.'
docs_path: checkbox-group
---

# Checkbox group

`EuiCheckboxGroup` generates a group of checkboxes from `options`. Use it to let users select several options from a small list.

<!-- eui-story id="forms-euicheckboxgroup--documentation" label="EuiCheckboxGroup" height="132" controls="compressed,disabled" -->

## Usage

### Options and selection

Pass `options`, each with an `id` and a `label`. Pass `idToSelectedMap` with the IDs of the selected options. `onChange` receives the ID of the option that was toggled.

### Legend

Add a `legend` when the option labels don't describe the group on their own.

### Spacing and disabled state

Use `compressed` to tighten the spacing between rows. `disabled` applies to all checkboxes. Set it on an option to disable only that one.

## Guidelines

### Option labels

Keep labels to one or two descriptive words so users can scan them. Don't repeat the same words in every label.

Use positive, active wording. Avoid negatives like "Do not include logs". Use sentence case.

Use one label structure in a group: all fragments or all sentences. Start all of them with a verb, a noun or a number. Don't end labels with punctuation. A question mark is fine if it adds clarity.

### Legend

Make the legend a noun that describes the choice, like "Data to ship". Don't repeat the options or phrase it as an instruction.

## API

<!-- eui-api definitions="EuiCheckboxGroup:form/checkbox/checkbox_group" -->

## Related guidance

- [Checkbox](/docs/components/checkbox/)
- [Radio group](/docs/components/radio-group/)
- [Selection component comparison](/docs/patterns/selection-controls/)
