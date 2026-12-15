---
title: Form
description: 'Groups form rows and controls, and shows a callout for form-level errors.'
docs_path: form
---

# Form

`EuiForm` groups `EuiFormRow` components. It renders a `div` by default. Pass `component="form"` to render a `form` element.

<!-- eui-story id="forms-euiform--playground" label="EuiForm" height="68" controls="fullWidth" -->

## Usage

### Grouping rows

Place `EuiFormRow` components inside `EuiForm`. Use the row to associate each control with a label, help text and error text. See [form row](/docs/components/form-row/) for labels, inline forms and sizing rows.

Set `component="form"` when you need a `form` element, for example to use `onSubmit` and `type="submit"` buttons.

### Width

Form elements flex to a max width of `400px` by default. Set `fullWidth` on `EuiForm` to make every row and control take the width of the container.

Each row and control reads this value from the form. You don't pass `fullWidth` to them. It works with all form controls and layout components that support `fullWidth`. A single row or control can opt out with `fullWidth={false}`.

Full width forms are often inappropriate. Make sure it works at every width the container can take. Long lines of text are hard to read, for example in a text area. To expand only some elements, set `fullWidth` on that row and its control instead. See [form row](/docs/components/form-row/).

### Validation

Apply `isInvalid` and, optionally, `error` to `EuiForm` and `EuiFormRow`. Errors are optional. Pass `error` as an array when you need to list more than one.

Set `isInvalid` on `EuiForm` to show a callout above the form. The callout lists the `error` messages, takes focus and is announced as an alert. Set `invalidCallout="none"` to hide it.

Mark invalid controls with `isInvalid` on the `EuiFormRow` and on the control itself. The example below shows the form-level callout with a list of errors.

<!-- eui-story id="forms-euiform--error" label="EuiForm with errors" height="206" -->

## Guidelines

### Validation error text

Show a message when the input differs from what the system expects and enforces:

- A required field that is still blank.
- An invalid value, for one or several reasons, such as forbidden characters, formatting or a duplicate.

Use clear language that helps users understand what they have to do.

- Use a simple, minimalist format for a required field: "Name is required."
- Tell users what happened and how to fix it: "This address is already used. Enter a different one."
- Be as precise as possible to describe the problem: "The key can't contain the `:` character."

<!-- eui-do id="forms-euiform--required-field-error" text="Use a simple, minimalist format for a required field." height="108" -->
<!-- eui-do id="forms-euiform--error-with-how-to-fix" text="Tell users what happened and how to fix it." height="108" -->
<!-- eui-do id="forms-euiform--precise-error" text="Be as precise as possible to describe the problem." height="108" -->

### Form layout

#### Maintain a standard layout

Keep the form in one column of inputs, with descriptions beside them when you use `EuiDescribedFormGroup`.

<!-- eui-do image="/img/guidelines/form-layout/01-do.svg" alt="Proper field alignment" text="To make groupings clearer and keep the user's eye in one path, it's better to keep inputs in a single column. If multiple fields are needed, they should still remain within the column." -->
<!-- eui-dont image="/img/guidelines/form-layout/02-dont.svg" alt="Incorrect field alignment" text="Avoid nesting form rows. It creates an uneven path for the user's eye to travel down the form." -->

#### Divide the form into sections

As a form grows longer, divide it into sections. This helps users scan it and gives visual breaks between fields.

<!-- eui-do image="/img/guidelines/form-layout/03-do.svg" alt="Proper use of dividers" text="Adding visual indicators can help clearly define the sections of the form." -->
<!-- eui-dont image="/img/guidelines/form-layout/04-dont.svg" alt="Incorrect use of panels" text="Using panels within panels creates too much visual noise and can make it confusing where sections begin and end." -->

<!-- eui-do image="/img/guidelines/form-layout/05-do.svg" alt="Proper use of spacing" text="Add more spacing between form groups than fields within the group to better define the grouping." -->
<!-- eui-dont image="/img/guidelines/form-layout/06-dont.svg" alt="incorrect use of spacing" text="Avoid using the same spacing between groups and individual fields. It is harder for the user to scan and understand the sections of the form." -->

## API

<!-- eui-api definitions="EuiForm:form/form" -->

## Related guidance

- [Form row](/docs/components/form-row/)
- [Error messages](/docs/patterns/error-messages/)
