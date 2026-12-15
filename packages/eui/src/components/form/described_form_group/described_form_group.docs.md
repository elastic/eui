---
title: Described form group
description: 'A section of form rows with a title and description beside the fields.'
docs_path: described-form-group
---

# Described form group

`EuiDescribedFormGroup` groups related form rows and adds a title and description in a column beside them. You can also use it with one `EuiFormRow` to show extra text next to the field. On mobile it stacks.

<!-- eui-story id="forms-euiform-euidescribedformgroup--playground" label="EuiDescribedFormGroup" height="164" width="768" -->

## Types

`EuiDescribedFormGroup` is for sections of related fields that need an explanation. For a single field with a label and help text, use [form row](/docs/components/form-row/) on its own.

## Usage

### Single and multiple rows

Use `EuiDescribedFormGroup` to create sections of associated form controls and rows. Put one or more `EuiFormRow` elements in it. With one row, the group is a way to show extra text next to the field. A group does not need a `description`.

When a row has no visible label, set `hasEmptyLabelSpace` on its `EuiFormRow` so it lines up with the others, and give the field an `aria-label`.

<!-- eui-story id="forms-euiform-euidescribedformgroup--multiple-fields" label="EuiDescribedFormGroup nested" height="294" width="768" -->

For where to use described groups in a form, see [form layout usage](/docs/patterns/form-layout/).

### Title and description

Pass the title as a heading element, such as `<h3>`, to `title`. Use `titleSize` to change its size.

Pass `description` as text or as nodes. It renders inside a small, subdued `EuiText`, so it can have links or any other content. Wrap nodes in a paragraph tag.

If the title and a field label are the same, point the `aria-labelledby` of the field at the title.

### Sizing described form rows

The group has a max width of 800px for best readability. To expand it to 100%, add `fullWidth` to the group, to each `EuiFormRow` and to the individual fields. The title and description then grow to fill the left column at any width, so make sure they don't get too wide.


`ratio` sets the width of the description column against the field column. The default is `half`. `third` and `quarter` give more room to the field column. You will most likely still need `fullWidth` on all the components. The description column has a minimum readable width, so it cannot shrink too far.

<!-- eui-story id="forms-euiform-euidescribedformgroup--full-width" label="EuiDescribedFormGroup full width" height="164" width="768" controls="ratio" -->

Both columns are `EuiFlexItem` wrappers. For more control, pass flex item props to `descriptionFlexItemProps` and `fieldFlexItemProps`.

## API

<!-- eui-api definitions="EuiDescribedFormGroup:form/described_form_group/described_form_group" -->

## Related guidance

- [Form layout usage](/docs/patterns/form-layout/#described-groups)
- [Form row](/docs/components/form-row/)
