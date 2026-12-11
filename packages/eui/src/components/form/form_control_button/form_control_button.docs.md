---
title: Form control button
description: 'A button that looks like a form input, for triggers such as popovers.'
docs_path: form-control-button
---

# Form control button

`EuiFormControlButton` is a button element that looks like a form input. Use it to trigger actions, such as opening a popover, from a form control.

<!-- eui-story id="forms-euiform-euiformcontrolbutton--documentation" label="EuiFormControlButton" height="68" -->

## Usage

- Use it only inside `EuiFormControlLayout`.
- It takes `EuiButtonEmpty` props plus input props. Use `value` and `placeholder` like an input.
- Pass extra content, such as a badge, as `children`.
- Set `isDropdown` on `EuiFormControlLayout` for a dropdown toggle that accounts for other layout icons.
- Pass `compressed`, `isDisabled` and `isInvalid` to the button and to the layout.
- For a popover, wrap the button in `EuiInputPopover` and set `aria-expanded` and `aria-controls` on it.

## API

<!-- eui-api definitions="EuiFormControlButton:form/form_control_button/form_control_button" -->

## Related guidance

- [Form control layout](/docs/components/form-control-layout/)
- [Input popover](/docs/components/input-popover/)
- [Button empty](/docs/components/button-empty/)
