---
title: Described form group
description: 'A section of form rows with a title and description beside the fields.'
docs_path: described-form-group
---

# Described form group

`EuiDescribedFormGroup` groups related form rows and adds a title and description in a column beside them. You can also use it with one `EuiFormRow` to show extra text next to the field. On mobile it stacks.

<!-- eui-story id="forms-euiform-euidescribedformgroup--documentation" label="EuiDescribedFormGroup" height="164" -->

## Usage

- Pass the title as a heading element, such as `<h3>`, to `title`. Use `titleSize` to change its size.
- Pass `description` as text or as nodes. Wrap nodes in a paragraph tag. It renders in a small, subdued `EuiText`.
- If the title and a label are the same, point `aria-labelledby` of the field at the title.
- The group has a max width of 800px. Set `fullWidth` on the group, the `EuiFormRow` **and** the fields to fill the container.
- `ratio` sets the description column width against the field column: `half` (default), `third` or `quarter`. It may need `fullWidth` on all components. The description column has a minimum width.
- Both columns are `EuiFlexItem`s. Use `descriptionFlexItemProps` and `fieldFlexItemProps` to customize them.

## API

<!-- eui-api definitions="EuiDescribedFormGroup:form/described_form_group/described_form_group" -->

## Related guidance

- [Form layout usage](/docs/components/forms/layouts/usage/#described-groups)
- [Form row](/docs/components/form-row/)
