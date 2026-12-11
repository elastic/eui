---
title: Form row
description: 'Connects a form control to its label, help text and error text.'
docs_path: form-row
---

# Form row

`EuiFormRow` associates a form control with a label, help text and error text. Wrap it in `EuiForm` to group rows.

<!-- eui-story id="forms-euiform-euiformrow--documentation" label="EuiFormRow" height="108" -->

## Usage

- `EuiFormRow` builds related ids from its own `id` and passes the `id` to the child control.
- Use `helpText` for hints and `error` for messages. Set `isInvalid` to show the errors.
- Use `labelAppend` to add content next to the label, for example a link.
- Use `isDisabled` to disable the child control.
- Use `hasChildLabel={false}` when the child already renders its own label, for example a switch. Use `EuiCheckboxGroup` with its `legend` for groups of checkboxes.
- Controls max out at `400px` wide. Set `fullWidth` on the row and the control to fill the container. Use it rarely.
- For inline forms, place rows in `EuiFlexGroup` items. Set `grow={false}` on items that should collapse.
- Set the width on the `EuiFlexItem`, not on the input.
- Use `hasEmptyLabelSpace` on a row without a label, such as a button next to labelled fields.
- Use `display="center"` or `centerCompressed` to vertically center a child that is not a form control.

## Guidelines

- Always pass `label` when you can. Without it, set `aria-label` on the control, or `aria-labelledby` with the id of an external label.

## API

<!-- eui-api definitions="EuiFormRow:form/form_row/form_row" -->

## Related guidance

- [Form](/docs/components/form/)
- [Error messages](/docs/patterns/error-messages/)
