---
title: Field text
description: 'A single-line text input. Wrap it in a form row to give it a label, help text and errors.'
docs_path: field-text
---

# Field text

`EuiFieldText` renders a basic `<input type="text">`. Use it to let users enter or edit a short piece of text.

<!-- eui-story id="forms-euifieldtext--playground" label="EuiFieldText" height="68" controls="compressed,isInvalid,isLoading" -->

## Types

For several lines of text, use [text area](/docs/components/text-area/). For passwords, use [field password](/docs/components/field-password/). For search queries, use [field search](/docs/components/field-search/). For numbers, use [field number](/docs/components/field-number/).

## Usage

### Labels and help text

:::{tip} Wrap your form controls in a form row
Use [`EuiFormRow`](/docs/components/form-row/) to associate the field with a label, help text and error text. `EuiFormRow` controls the `id` of its wrapped child to link them.
:::

With no visible label, set `aria-label` on the field.

<!-- eui-story id="forms-euifieldtext--with-form-row" label="With form row" height="124" -->

### Validation

Use `isInvalid` for error styles. Use `isLoading` while validating.

<!-- eui-story id="forms-euifieldtext--invalid" label="Invalid" height="108" -->

### Attached content

Use `prepend` and `append` for text or elements attached to the input. Use `icon` for an icon inside it. See [form prepend](/docs/components/form-prepend/) and [form append](/docs/components/form-append/).

<!-- eui-story id="forms-euifieldtext--with-prepend-and-append" label="With prepend and append" height="68" -->

### Width and density

Use `fullWidth` to fill the container and `compressed` for dense layouts.

<!-- eui-story id="forms-euifieldtext--full-width" label="Full width" height="68" -->

### Read only and disabled

`readOnly` follows `disabled` unless you set it, so a disabled field also can't change its value.

<!-- eui-story id="forms-euifieldtext--read-only-and-disabled" label="Read only and disabled" height="68" -->

### Inside a delimited layout

`controlOnly` removes the layout wrapper and ignores `icon`, `prepend` and `append`. Use it inside `EuiFormControlLayoutDelimited`.

## Guidelines

### Labels

Avoid long labels, but don't sacrifice clarity. Say what the field is in the label. If needed, put additional information in help text and tooltips. Don't put everything in the label, it is hard to scan.

For example, use the label "Version" with the help text "Use the `major.minor` format. You can use wildcards `*` to span over multiple versions." Don't use the label "Numeric version (e.g. `2.*`)".

### Hint text

Place hints and instructions outside the field, in help text, so they are always visible to the user. Keep them short, two sentences at most, written as complete sentences with ending punctuation. Use hint text to:

- Explain why you are asking a certain question: "We will only email you if there is a problem with your order."
- Give clarifying details on what to type: "Enter the full 32-character ID."
- Tell the user where to find the information you are asking for: "Find the Elasticsearch cluster ID on the main administration page of your deployment."

For example, the help text "Use shorthand notation, such as 30s, 10m, or 1h." for a "Timeout" field clarifies what goes inside it.

### Placeholder text

Use `placeholder` to describe the expected value or to give a useful example, for example `+33600000000` for a phone number. Don't start it with "for example" or "e.g.".

<!-- eui-story id="forms-euifieldtext--with-placeholder" label="With placeholder" height="88" -->

Add placeholder text in addition to the label and help text, not as a replacement. Omit it if it adds no value, and keep it short. Don't use text that adds no value, such as "Type here".

Put information that is essential to complete the form, such as "Enter a valid IP address.", in help text outside the field so it is always visible. Don't hide it in the placeholder.

When space is limited and the UI is very simple, you can use labels as placeholder text, for example "Key" and "Value" fields in a row with an "Add" button. This must stay an exception. If space allows it, put labels outside the fields. A row without a label next to labelled fields needs `hasEmptyLabelSpace` on its `EuiFormRow`.

## API

<!-- eui-api definitions="EuiFieldText:form/field_text/field_text" -->

## Related guidance

- [Text area](/docs/components/text-area/)
- [Form rows](/docs/components/form-row/)
- [Password field](/docs/components/field-password/)
- [Inline edit](/docs/components/inline-edit-text/)
