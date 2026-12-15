---
title: Form control button
description: 'A button that looks like a form input, for triggers such as popovers.'
docs_path: form-control-button
---

# Form control button

`EuiFormControlButton` renders a semantic `button` element that looks like a form input. Use it for interactive buttons inside form layouts that must keep the form control styling, for example to open a popover.

<!-- eui-story id="forms-euiform-euiformcontrolbutton--basic" label="EuiFormControlButton" height="68" controls="compressed,isDisabled,isInvalid" -->

## Usage

### Layout

:::{warning}
`EuiFormControlButton` is meant to only be used inside `EuiFormControlLayout`. The layout gives it the expected visual output and consistency with input controls.
:::

:::{tip} Dropdown styling
Set `isDropdown` on `EuiFormControlLayout` to indicate a dropdown toggle that accounts for other form layout icons.
:::

The button takes `compressed`, `isDisabled` and `isInvalid` from the layout unless you set them on the button. Set `clear` on the layout to add a clear button.

<!-- eui-story id="forms-euiform-euiformcontrolbutton--with-clear-button" label="EuiFormControlButton clear button" height="68" -->

### Content

It takes the base [`EuiButtonEmpty`](/docs/components/button-empty/) props plus input props. Use `value` and `placeholder` to provide content like an input. Add `iconType` for an icon. Pass additional content, such as a badge, as `children`.

The example below shows a placeholder only, a value only, and a value with an icon and a badge.

<!-- eui-story id="forms-euiform-euiformcontrolbutton--content" label="EuiFormControlButton content" height="240" -->

### Popovers

For a popover, wrap the button in `EuiInputPopover`. Set `role="combobox"`, `aria-expanded` and `aria-controls` on the button. The example below shows a popover with a selectable list.

<!-- eui-story id="forms-euiform-euiformcontrolbutton--with-popover" label="EuiFormControlButton popover" height="360" -->

## API

<!-- eui-api definitions="EuiFormControlButton:form/form_control_button/form_control_button" -->

## Related guidance

- [Form control layout](/docs/components/form-control-layout/)
- [Input popover](/docs/components/input-popover/)
- [Button empty](/docs/components/button-empty/)
