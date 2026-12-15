---
title: Text area
description: 'A multi-line text input. Wrap it in a form row to give it a label, help text and errors.'
docs_path: text-area
---

# Text area

`EuiTextArea` renders a basic `<textarea>`. Use it to let users enter longer, multi-line text.

<!-- eui-story id="forms-euitextarea--basic" label="EuiTextArea" height="178" controls="compressed,isInvalid,isLoading,resize" -->

## Types

`EuiTextArea` renders a basic HTML `<textarea>` for multi-line text. For a single line of text, use [field text](/docs/components/field-text/).

## Usage

### Labels

Wrap the text area in [`EuiFormRow`](/docs/components/form-row/) to associate it with a label, help text and error text in an accessible way. `EuiFormRow` sets the `id` of its child to link it to the label and help text. With no visible label, set `aria-label`.

<!-- eui-story id="forms-euitextarea--with-label" label="EuiTextArea label" height="218" -->

### Validation

Use `isInvalid` for error styles. Use `isLoading` while validating.

<!-- eui-story id="forms-euitextarea--invalid" label="EuiTextArea invalid" height="218" -->

### Clearing and icons

Use `isClearable` to show a button that clears the text. Use `icon` for an icon inside the field.

<!-- eui-story id="forms-euitextarea--clearable-with-icon" label="EuiTextArea clearable with icon" height="178" -->

### Layout

`resize` sets the resize direction and defaults to `vertical`. Use `fullWidth` to fill the container and `compressed` for dense layouts.

<!-- eui-story id="forms-euitextarea--full-width" label="EuiTextArea layout" height="178" controls="compressed,fullWidth" -->

## Guidelines

### Labels

Avoid long labels, but don't sacrifice clarity. Say what the field is in the label. If needed, put additional information in help text and tooltips. Don't put everything in the label, it is hard to scan.

For example, use the label "Version" with the help text "Use the `major.minor` format. You can use wildcards `*` to span over multiple versions." Don't use the label "Numeric version (e.g. `2.*`)".

### Hint text

Place hints and instructions outside the field, in help text, so they are always visible to the user. Keep them short, two sentences at most, written as complete sentences with ending punctuation. Use hint text to:

- Explain why you are asking a certain question: "We will only email you if there is a problem with your order."
- Give clarifying details on what to type: "Enter the full 32-character ID."
- Tell the user where to find the information you are asking for: "Find the Elasticsearch cluster ID on the main administration page of your deployment."

### Placeholder text

Use `placeholder` to describe the expected value or to give a useful example, for example `+33600000000` for a phone number. Don't start it with "for example" or "e.g.".

Add placeholder text in addition to the label and help text, not as a replacement. Put information that is essential to complete the form outside the field, so it is always visible. Omit the placeholder if it adds no value, and keep it short. Don't use filler such as "Type here".

When space is limited and the UI is very simple, you can use labels as placeholder text, for example "Key" and "Value" fields in a row with an "Add" button. This must stay an exception. If space allows it, put labels outside the fields.

## API

<!-- eui-api definitions="EuiTextArea:form/text_area/text_area" -->

## Related guidance

- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
