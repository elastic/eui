---
title: Form row
description: 'Connects a form control to its label, help text and error text.'
docs_path: form-row
---

# Form row

`EuiFormRow` associates a form control with a label, help text and error text. Wrap it in `EuiForm` to group rows.

<!-- eui-story id="forms-euiform-euiformrow--playground" label="EuiFormRow" height="108" controls="isDisabled,isInvalid" -->

## Types

The default `display` is `row`. Use `columnCompressed` for a compact, horizontal layout. Use `center` or `centerCompressed` to align content that is not a form control with inline fields. `rowCompressed` is deprecated and does not change styles.

## Usage

### Grouping rows with a form

Use `EuiForm` to group `EuiFormRow`s. By default `EuiForm` renders a `div`. Pass `component="form"` to render a `<form>` element.

### Labels and messages

Pass `label` for the visible label. Use `helpText` for hints and `error` for messages. Set `isInvalid` to show the error. Use `labelAppend` to add content next to the label, such as a link.

<!-- eui-story id="forms-euiform-euiformrow--labels-and-messages" label="EuiFormRow label and messages" height="128" controls="isInvalid" -->

:::{warning} EuiFormRow controls the child `id`
`EuiFormRow` composes related ids for the associated labels and help texts based on the `id` passed on `EuiFormRow`, and passes it down to the child form element.
:::

### Disabled rows

Use `isDisabled` to disable the child control. The row also passes it to the label.

### Controls with their own label

Use `hasChildLabel={false}` when the child already renders its own label, such as a switch. Use a switch instead of a single checkbox in a row.

<!-- eui-story id="forms-euiform-euiformrow--switch-without-child-label" label="EuiFormRow with a switch" height="68" -->

### Checkbox groups

Don't wrap `EuiCheckboxGroup` in a row. Pass `legend` to the group instead.

### Rows without a label

Use `hasEmptyLabelSpace` on a row without a label, such as a button next to labelled fields. It keeps the control aligned with the others.

### Width

Controls max out at `400px` wide. Set `fullWidth` on the row and on the control to fill the container. The row does not pass `fullWidth` to its child.

Use it rarely. It is mostly useful for isolated controls like search bars and sliders, and sometimes for text areas. Very long lines are hard to read, which is why forms are not always 100% wide.

<!-- eui-story id="forms-euiform-euiformrow--full-width" label="EuiFormRow full width" height="108" -->

### Global full width

To make every row and control in a form full width, set `fullWidth` on the root `EuiForm`. Rows and controls read it from the form, so you don't pass it to each one.

It works with all form controls and layout components that support `fullWidth`, such as `EuiDescribedFormGroup`. Set `fullWidth={false}` on a control to opt it out.

Check that the form looks right at every width its container can take. A full-width form is inappropriate in many situations.

<!-- eui-story id="forms-euiform-euiformrow--global-full-width" label="EuiForm full width" height="240" -->

### Inline forms

Make inline forms with `EuiFlexGroup`. Place each row in an `EuiFlexItem`. Set `grow={false}` on items that should collapse, such as a button.

A row without a label, like the button's, needs `hasEmptyLabelSpace`.

<!-- eui-story id="forms-euiform-euiformrow--inline-layout" label="EuiFormRow inline" height="156" width="768" -->

### Sizing inline form rows

To size a control, set `width` or change `grow` on its wrapping `EuiFlexItem`. When a field must be smaller, set the width on the flex item, not on the input. The input resizes to fit.

When a row wraps content that is not a form control and it must center vertically with the other controls, set `display` to `center` or `centerCompressed`.

<!-- eui-story id="forms-euiform-euiformrow--inline-sizing" label="EuiFormRow inline sizing" height="88" width="768" -->

## Guidelines

:::{accessibility} Accessibility requirement
Whenever possible, pass a `label` to `EuiFormRow`. If not using the `label` prop, you must instead apply an `aria-label` directly to the wrapped form control, or an `aria-labelledby` with the text node ID of an external label.
:::

## API

<!-- eui-api definitions="EuiFormRow:form/form_row/form_row" -->

## Related guidance

- [Form](/docs/components/form/)
- [Error messages](/docs/patterns/error-messages/)
