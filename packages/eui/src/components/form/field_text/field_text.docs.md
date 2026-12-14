---
title: Field text
description: 'A single-line text input. Wrap it in a form row to give it a label, help text and errors.'
docs_path: field-text
---

# Field text

`EuiFieldText` renders a basic `<input type="text">`. Use it to let users enter or edit a short piece of text.

<!-- eui-story id="forms-euifieldtext--documentation" label="EuiFieldText" height="68" controls="compressed,isInvalid,isLoading" -->

## Types

For several lines of text, use [text area](/docs/components/text-area/). For passwords, use [field password](/docs/components/field-password/). For search queries, use [field search](/docs/components/field-search/). For numbers, use [field number](/docs/components/field-number/).

## Usage

### Labels and help text

Wrap it in `EuiFormRow` for a label, help text and error text. `EuiFormRow` sets the `id` of its child. With no visible label, set `aria-label`.

### Validation

Use `isInvalid` for error styles. Use `isLoading` while validating.

### Attached content

Use `prepend` and `append` for text or elements attached to the input. Use `icon` for an icon inside it.

### Width and density

Use `fullWidth` to fill the container and `compressed` for dense layouts.

`readOnly` follows `disabled` unless you set it.

### Inside a delimited layout

`controlOnly` removes the layout wrapper and ignores `icon`, `prepend` and `append`. Use it inside `EuiFormControlLayoutDelimited`.

## Guidelines

### Labels and hints

Keep labels short and clear. Put hints outside the field, in help text, so they stay visible. Keep them to two sentences or fewer.

### Placeholders

Use `placeholder` for a short example of the expected value, in addition to the label and help text. Don't start a placeholder with "for example" or "e.g.". Don't use filler like "Type here".

Don't put information needed to complete the form only in the placeholder. Use placeholders as labels only in simple, space-limited UIs. Keep it an exception.

## API

<!-- eui-api definitions="EuiFieldText:form/field_text/field_text" -->

## Related guidance

- [Text area](/docs/components/text-area/)
- [Form rows](/docs/components/form-row/)
- [Password field](/docs/components/field-password/)
- [Inline edit](/docs/components/inline-edit-text/)
