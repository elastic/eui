---
title: Expression
description: 'Show a description and value pair, such as a query clause or rule condition.'
docs_path: expression
---

# Expression

`EuiExpression` shows a `description` (left) and a `value` (right). Pass `onClick` to make it a button.

<!-- eui-story id="forms-euiexpression--documentation" label="EuiExpression" height="58" -->

## Usage

- `description` is required. `value` is optional.
- `onClick` renders a `button` with clickable styling. Pair it with `EuiPopover` to edit the value, and set `isActive` while the popover is open.
- String several expressions together. They sit inline and wrap at logical points.
- `color` only colors the `description`. `isActive` also uses `color`.
- `isInvalid` shows the error state and overrides `color` with danger.
- `display="columns"` puts each expression on its own line with the `description` aligned right. Use it when text is long or both parts vary.
- `descriptionWidth` sets the column width (default 20%). Use the same width for all expressions in a group.
- `textWrap="truncate"` truncates text. It only works for string `description` and `value`. For nodes, add the `.eui-textTruncate` class to all sub-children.

## API

<!-- eui-api definitions="EuiExpression:expression/expression" -->
