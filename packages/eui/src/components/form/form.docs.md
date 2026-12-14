---
title: Form
description: 'Groups form rows and controls, and shows a callout for form-level errors.'
docs_path: form
---

# Form

`EuiForm` groups `EuiFormRow` components. It renders a `div` by default. Pass `component="form"` to render a `form` element.

<!-- eui-story id="forms-euiform--documentation" label="EuiForm" height="108" controls="fullWidth" -->

## Usage

### Width

Set `fullWidth` on `EuiForm` to make every row and control full width. A single control can opt out with `fullWidth={false}`.

### Errors

Set `isInvalid` to show a callout above the form. Pass `error` as an array to list more than one message. Set `invalidCallout="none"` to hide the callout.

Mark invalid controls with `isInvalid` on the `EuiFormRow` and on the control itself. The example below shows both levels.

<!-- eui-story id="forms-euiform--documentation-validation" label="EuiForm with errors" height="206" -->

## Guidelines

### Validation messages

Show a message when the input differs from what the system expects: a blank required field, or an invalid value such as forbidden characters, a bad format or a duplicate.

Tell users what happened and how to fix it, for example "This address is already used. Enter a different one." Be precise. Name the problem, for example "The key can't contain the `:` character." Keep the message for a required field short, for example "Name is required."

## API

<!-- eui-api definitions="EuiForm:form/form" -->

## Related guidance

- [Form row](/docs/components/form-row/)
- [Error messages](/docs/patterns/error-messages/)
