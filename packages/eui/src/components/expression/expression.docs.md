---
title: Expression
description: 'Show a description and value pair, such as a query clause or rule condition.'
docs_path: expression
---

# Expression

`EuiExpression` shows a `description` (left) and a `value` (right). Use it to show a rule or query clause that users can read and edit.

<!-- eui-story id="forms-euiexpression--documentation" label="EuiExpression" height="58" controls="color,display,uppercase" -->

## Usage

### Content

`description` is required. `value` is optional.

### Clickable expressions

Pass `onClick` to render a `button` with clickable styling. Pair it with `EuiPopover` to edit the value, and set `isActive` while the popover is open. The example below does this.

<!-- eui-story id="forms-euiexpression--documentation-with-popover" label="EuiExpression with popover" height="320" -->

### Grouping

String several expressions together. They sit inline and wrap at logical points.

Set `display="columns"` to put each expression on its own line, with the `description` aligned right. Use it when text is long or both parts vary. `descriptionWidth` sets the column width (default 20%). Use the same width for all expressions in a group.

### Colors and errors

`color` only colors the `description`. `isActive` also uses `color`. `isInvalid` shows the error state and overrides `color` with danger.

### Long text

`textWrap="truncate"` truncates text. It only works for string `description` and `value`. For nodes, add the `.eui-textTruncate` class to all sub-children. The example below truncates in a narrow container.

<!-- eui-story id="forms-euiexpression--documentation-truncate" label="EuiExpression truncate" height="120" -->

## API

<!-- eui-api definitions="EuiExpression:expression/expression" -->
