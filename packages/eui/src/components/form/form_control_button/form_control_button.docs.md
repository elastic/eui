---
title: Form control button
description: 'A button that looks like a form input, for triggers such as popovers.'
docs_path: form-control-button
---

# Form control button

`EuiFormControlButton` is a button element that looks like a form input. Use it to trigger actions, such as opening a popover, from a form control.

<!-- eui-story id="forms-euiform-euiformcontrolbutton--documentation" label="EuiFormControlButton" height="68" controls="compressed,isDisabled,isInvalid" -->

## Usage

### Layout

:::{warning}
`EuiFormControlButton` is meant to only be used inside `EuiFormControlLayout`.
:::

:::{tip} Dropdown styling
Set `isDropdown` on `EuiFormControlLayout` to indicate a dropdown toggle that accounts for other form layout icons.
:::

Pass `compressed`, `isDisabled` and `isInvalid` to the button and to the layout.

### Content

It takes `EuiButtonEmpty` props plus input props. Use `value` and `placeholder` like an input. Pass extra content, such as a badge, as `children`.

### Popovers

For a popover, wrap the button in `EuiInputPopover` and set `aria-expanded` and `aria-controls` on it. The example below shows a popover with a selectable list.

<!-- eui-story id="forms-euiform-euiformcontrolbutton--documentation-popover" label="EuiFormControlButton popover" height="360" -->

## API

<!-- eui-api definitions="EuiFormControlButton:form/form_control_button/form_control_button" -->

## Related guidance

- [Form control layout](/docs/components/form-control-layout/)
- [Input popover](/docs/components/input-popover/)
- [Button empty](/docs/components/button-empty/)
