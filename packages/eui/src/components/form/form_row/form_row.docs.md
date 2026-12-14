---
title: Form row
description: 'Connects a form control to its label, help text and error text.'
docs_path: form-row
---

# Form row

`EuiFormRow` associates a form control with a label, help text and error text. Wrap it in `EuiForm` to group rows.

<!-- eui-story id="forms-euiform-euiformrow--documentation" label="EuiFormRow" height="108" controls="isDisabled,isInvalid" -->

## Types

The default `display` is `row`. Use `columnCompressed` for a compact, horizontal layout. Use `center` or `centerCompressed` to align content that is not a form control with inline fields. `rowCompressed` is deprecated and does not change styles.

## Usage

### Labels and messages

Pass `label` for the visible label. Use `helpText` for hints and `error` for messages. Set `isInvalid` to show the error. Use `labelAppend` to add content next to the label, such as a link.

:::{warning} EuiFormRow controls the child `id`
`EuiFormRow` composes related ids for the associated labels and help texts based on the `id` passed on `EuiFormRow`, and passes it down to the child form element.
:::

### Disabled and labelled children

Use `isDisabled` to disable the child control. Use `hasChildLabel={false}` when the child already renders its own label, such as a switch. For groups of checkboxes, use `EuiCheckboxGroup` with its `legend`.

Use `hasEmptyLabelSpace` on a row without a label, such as a button next to labelled fields.

### Width

Controls max out at `400px` wide. Set `fullWidth` on the row and the control to fill the container. Use it rarely. Set the width on the `EuiFlexItem`, not on the input.

<!-- eui-story id="forms-euiform-euiformrow--documentation-full-width" label="EuiFormRow full width" height="108" -->

### Inline forms

For inline forms, place rows in `EuiFlexGroup` items. Set `grow={false}` on items that should collapse.

<!-- eui-story id="forms-euiform-euiformrow--documentation-inline" label="EuiFormRow inline" height="88" width="768" -->

## Guidelines

:::{accessibility} Accessibility requirement
Whenever possible, pass a `label` to `EuiFormRow`. If not using the `label` prop, you must instead apply an `aria-label` directly to the wrapped form control, or an `aria-labelledby` with the text node ID of an external label.
:::

## API

<!-- eui-api definitions="EuiFormRow:form/form_row/form_row" -->

## Related guidance

- [Form](/docs/components/form/)
- [Error messages](/docs/patterns/error-messages/)
