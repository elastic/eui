---
title: Text area
description: 'A multi-line text input. Wrap it in a form row to give it a label, help text and errors.'
docs_path: text-area
---

# Text area

`EuiTextArea` renders a basic `<textarea>`. Use it to let users enter longer, multi-line text.

<!-- eui-story id="forms-euitextarea--documentation" label="EuiTextArea" height="178" controls="compressed,isInvalid,isLoading,resize" -->

## Types

For a single line of text, use [field text](/docs/components/field-text/).

## Usage

### Labels

Wrap it in `EuiFormRow` for a label, help text and error text. `EuiFormRow` sets the `id` of its child. With no visible label, set `aria-label`.

### Validation

Use `isInvalid` for error styles. Use `isLoading` while validating.

### Clearing and icons

Use `isClearable` to show a button that clears the text. Use `icon` for an icon inside the field.

### Layout

`resize` sets the resize direction and defaults to `vertical`. Use `fullWidth` to fill the container and `compressed` for dense layouts.

## Guidelines

Keep labels short and clear. Put extra detail in help text, so it stays visible. Put hints outside the field, in help text.

Use `placeholder` for a short example, in addition to the label and help text. Don't use it as a replacement.

## API

<!-- eui-api definitions="EuiTextArea:form/text_area/text_area" -->

## Related guidance

- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
