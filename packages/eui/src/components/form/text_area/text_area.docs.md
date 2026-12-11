---
title: Text area
description: 'A multi-line text input. Wrap it in a form row to give it a label, help text and errors.'
docs_path: text-area
---

# Text area

`EuiTextArea` renders a basic `<textarea>`. Use it to let users enter longer, multi-line text.

<!-- eui-story id="forms-euitextarea--documentation" label="EuiTextArea" height="178" -->

## Usage

- Wrap it in `EuiFormRow` for a label, help text and error text. `EuiFormRow` sets the `id` of its child.
- With no visible label, set `aria-label`.
- Use `isInvalid` for error styles. Use `isLoading` while validating.
- Use `isClearable` to show a button that clears the text.
- Use `resize` to set the resize direction. It defaults to `vertical`.
- Use `fullWidth` to fill the container and `compressed` for dense layouts.
- Use `icon` for an icon inside the field.

## Guidelines

- Keep labels short and clear. Put extra detail in help text.
- Put hints outside the field, in help text, so they stay visible.
- Use `placeholder` for a short example, in addition to the label and help text. Don't use it as a replacement.

## API

<!-- eui-api definitions="EuiTextArea:form/text_area/text_area" -->

## Related guidance

- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
