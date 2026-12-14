---
title: Checkable card
description: 'A radio or checkbox wrapped in a prominent panel that can show children.'
docs_path: checkable-card
---

# Checkable card

`EuiCheckableCard` wraps an `EuiRadio` or `EuiCheckbox` in a more prominent panel. It can display `children` below the label.

<!-- eui-story id="display-euicheckablecard--documentation" label="EuiCheckableCard" height="76" controls="checkableType,checked,disabled" -->

## Types

Set `checkableType` to `radio` (the default) or `checkbox`. Radio cards work as a group with one shared `name`. Checkbox cards are independent of each other.

## Usage

### Labels and state

Give each card a unique `id` and a `label`. For radios, share one `name` across the group and control `checked` and `onChange`.

### Extra content

Use `children` for extra content. Disable nested controls when the card is not checked.

## Guidelines

### Radio groups

Wrap a radio group in an `EuiFormFieldset` with a `legend`. This is an accessibility requirement.

## API

<!-- eui-api definitions="EuiCheckableCard:card/checkable_card/checkable_card" -->

## Related guidance

- [Card](/docs/components/card/)
