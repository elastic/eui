---
title: Expression
description: 'Show a description and value pair, such as a query clause or rule condition.'
docs_path: expression
---

# Expression

`EuiExpression` shows a `description` (left) and a `value` (right). Use it to show a rule or query clause that users can read and edit.

<!-- eui-story id="forms-euiexpression--playground" label="EuiExpression" height="56" controls="color,display,uppercase" -->

## Usage

### Content

`description` (left side) is required. `value` (right side) is optional.

### Clickable expressions

Pass `onClick` to render a `button` with extra styling that shows it is clickable. Pair it with `EuiPopover` to edit the value, and set `isActive` while the popover is open.

<!-- eui-story id="forms-euiexpression--with-popover" label="EuiExpression with popover" height="320" -->

### Colors

`color` only colors the `description`. `isActive` also uses `color`.

### Stringing a bunch together

When an expression is more than one description and value pair, string several expressions together. They sit inline and wrap at logical points.

<!-- eui-story id="forms-euiexpression--multiple" label="Several EuiExpression" height="56" -->

### Column display

Displaying several expressions in a paragraph is not always ideal, for example when both the `description` and the `value` are variable or when their text is long. Set `display="columns"` to use a column display instead.

In column display, each expression is its own line and the `description` column is aligned to the right. The default `descriptionWidth` is 20%. When you display a group of expressions, set the same width for all descriptions.

<!-- eui-story id="forms-euiexpression--column-group" label="EuiExpression column group" height="144" -->

### Invalid state

Set `isInvalid` to show the error state. It overrides `color` with danger.

<!-- eui-story id="forms-euiexpression--invalid" label="Invalid EuiExpression" height="56" -->

### Truncate text

Set `textWrap="truncate"` to truncate the content. It only works properly when `description` and `value` are strings. If you use nodes, add the `.eui-textTruncate` utility class to all their sub-children.

<!-- eui-story id="forms-euiexpression--truncate" label="EuiExpression truncate" height="120" -->

## API

<!-- eui-api definitions="EuiExpression:expression/expression" -->
