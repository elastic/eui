---
title: Field password
description: 'A password input that hides what users type, with an optional show and hide toggle.'
docs_path: field-password
---

# Field password

`EuiFieldPassword` renders an `<input type="password">`. The characters are hidden as users type.

<!-- eui-story id="forms-euifieldpassword--basic" label="EuiFieldPassword" height="68" controls="compressed,isInvalid,type" -->

## Types

`EuiFieldPassword` renders a basic HTML `<input type="password">` element, where the content is obfuscated. When users type in the field, the characters show as asterisks.

`type` sets how the input hides text:

- `password` (default) always hides it.
- `text` always shows it, for manual handling of obfuscation.
- `dual` adds a toggle so users can show or hide it.

For plain text, use [field text](/docs/components/field-text/).

## Usage

### Labels and help text

:::{tip} Wrap your form controls in a form row
Use [`EuiFormRow`](/docs/components/form-row/) to associate the field with a label, help text and error text. `EuiFormRow` controls the `id` of its wrapped child to link them.
:::

With no visible label, set `aria-label` on the field.

<!-- eui-story id="forms-euifieldpassword--with-form-row" label="EuiFieldPassword with a form row" height="108" -->

### Showing passwords

Let users switch between showing and obfuscating the password with `type="dual"`. This makes the experience more user-friendly and accessible. The toggle is an icon button added as the first `append` element. Use `dualToggleProps` to customize it, as it extends `EuiButtonIcon`.

### Attached content

Use `prepend` and `append` for elements attached to the input.

<!-- eui-story id="forms-euifieldpassword--with-prepend-and-append" label="EuiFieldPassword attached content" height="68" -->

### Validation and density

Use `isInvalid` for error styles, `fullWidth` to fill the container and `compressed` for dense layouts.

## Guidelines

Labels, hint text and placeholder text follow the same rules as [field text](/docs/components/field-text/).

## API

<!-- eui-api definitions="EuiFieldPassword:form/field_password/field_password" -->

## Related guidance

- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
