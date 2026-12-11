---
title: Field password
description: 'A password input that hides what users type, with an optional show and hide toggle.'
docs_path: field-password
---

# Field password

`EuiFieldPassword` renders an `<input type="password">`. The characters are hidden as users type.

<!-- eui-story id="forms-euifieldpassword--documentation" label="EuiFieldPassword" height="68" -->

## Usage

- Wrap it in `EuiFormRow` for a label, help text and error text. `EuiFormRow` sets the `id` of its child.
- With no visible label, set `aria-label`.
- Set `type="dual"` to let users toggle between showing and hiding the password. This is easier to use and more accessible.
- Use `dualToggleProps` to customize the toggle button.
- Use `prepend` and `append` for elements attached to the input.
- Use `isInvalid` for error styles, `fullWidth` to fill the container and `compressed` for dense layouts.

## Guidelines

- Keep labels short and clear. Put extra detail in help text, outside the field.
- Use `placeholder` in addition to the label, not as a replacement.

## API

<!-- eui-api definitions="EuiFieldPassword:form/field_password/field_password" -->

## Related guidance

- [Field text](/docs/components/field-text/)
- [Form rows](/docs/components/form-row/)
