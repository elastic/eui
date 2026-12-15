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

<!-- eui-do id="forms-euifieldtext--label-with-help-text" text="Say what the field is in the label. Use help text for additional information." height="124" -->
<!-- eui-dont id="forms-euifieldtext--long-label" text="Put everything in the label. It's hard to scan." height="88" -->

### Hint text

Place hints and instructions outside the field, in help text, so they are always visible to the user. Keep them short, two sentences at most, written as complete sentences with ending punctuation. Use hint text to:

- Explain why you are asking a certain question: "We will only email you if there is a problem with your order."
- Give clarifying details on what to type: "Enter the full 32-character ID."
- Tell the user where to find the information you are asking for: "Find the Elasticsearch cluster ID on the main administration page of your deployment."

<!-- eui-do id="forms-euifieldtext--help-text-clarifying-input" text="Help users make the right decision by clarifying what goes inside a field." height="108" -->
<!-- eui-do id="forms-euifieldtext--help-text-complete-sentence" text="Use complete sentences and ending punctuation." height="108" -->

### Placeholder text

Use `placeholder` to describe the expected value or to give a useful example, for example `+33600000000` for a phone number. Don't start it with "for example" or "e.g.".

<!-- eui-do id="forms-euifieldtext--placeholder-with-simple-example" text="Provide a simple example that highlights the expected syntax or value." height="108" -->
<!-- eui-dont id="forms-euifieldtext--placeholder-starting-with-example" text="Start with `for example`, or `e.g.`." height="108" -->

Add placeholder text in addition to the label and help text, not as a replacement. Omit it if it adds no value, and keep it short. Don't use text that adds no value, such as "Type here".

Put information that is essential to complete the form in help text outside the field so it is always visible.

<!-- eui-do id="forms-euifieldtext--placeholder-with-essential-help-text" text="Place info essential to completing the form outside the field so that it is always visible." height="108" -->
<!-- eui-dont id="forms-euifieldtext--placeholder-with-no-value" text="Use text that adds no value, such as Type here." height="108" -->

When space is limited and the UI is very simple, you can use labels as placeholder text, for example "Key" and "Value" fields in a row with an "Add" button. This must stay an exception. If space allows it, put labels outside the fields. A row without a label next to labelled fields needs `hasEmptyLabelSpace` on its `EuiFormRow`.

<!-- eui-do id="forms-euifieldtext--labels-as-placeholders" text="When space is limited and the UI is very simple, you can use field labels as placeholder text. This must stay an exception." height="68" width="600" -->
<!-- eui-do id="forms-euifieldtext--labels-outside-fields" text="If space allows it, prefer following the rule described earlier with labels outside of the fields." height="88" width="600" -->

## API

<!-- eui-api definitions="EuiFieldText:form/field_text/field_text" -->

## Related guidance

- [Text area](/docs/components/text-area/)
- [Form rows](/docs/components/form-row/)
- [Password field](/docs/components/field-password/)
- [Inline edit](/docs/components/inline-edit-text/)
