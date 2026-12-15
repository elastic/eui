---
title: Checkable card
description: 'A radio or checkbox wrapped in a prominent panel that can show children.'
docs_path: checkable-card
---

# Checkable card

`EuiCheckableCard` wraps an `EuiRadio` or `EuiCheckbox` in a more prominent panel. It can display `children` below the label.

<!-- eui-story id="display-euicheckablecard--basic" label="EuiCheckableCard" height="76" controls="checkableType,checked,disabled" -->

## Types

`EuiCheckableCard` wraps an `EuiRadio` or `EuiCheckbox` with a more prominent panel, which lets it display `children`. Set `checkableType` to choose which one.

### Checkbox

Use `checkableType="checkbox"` for a single card that turns an option on or off. Control it with `checked` and `onChange`.

<!-- eui-story id="display-euicheckablecard--checkbox" label="EuiCheckableCard checkbox" height="76" -->

### Radio

`radio` is the default. Radio cards work as a group with one shared `name`, so only one card in the group can be checked.

<!-- eui-story id="display-euicheckablecard--radio-group" label="EuiCheckableCard radio group" height="164" -->

## Usage

### Labels and state

Give each card a unique `id` and a `label`. For radios, share one `name` across the group and control `checked` and `onChange`.

### Extra content

Use `children` for extra content below the label. Disable nested controls when the card is not checked. The example below shows a radio group with a nested radio group.

<!-- eui-story id="display-euicheckablecard--with-nested-radio-group" label="EuiCheckableCard with children" height="232" -->

## Guidelines

### Radio groups

:::{accessibility} Accessibility requirement
When used as a radio group, you must provide a `fieldset` with a `legend`. Use `EuiFormFieldset` for it.
:::

## API

<!-- eui-api definitions="EuiCheckableCard:card/checkable_card/checkable_card" -->

## Related guidance

- [Card](/docs/components/card/)
