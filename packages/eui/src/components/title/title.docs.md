---
title: Title
description: 'Styles page, section and content headings without adding margins.'
docs_path: title
---

# Title

`EuiTitle` styles the page, section and content headings used in Kibana. Unlike `EuiText`, it is margin neutral and better suited to layout design.

<!-- eui-story id="display-euititle--playground" label="EuiTitle" height="56" controls="size" -->

## Usage

### Wrapping and size

Wrap one element, usually a heading tag. Any markup works, since `EuiTitle` only applies style. Set `size` to `l`, `m` (default), `s`, `xs`, `xxs` or `xxxs`.

### Page title

Use `size="l"` for the page title. Only one should exist per page.

### Uppercase

Set `textTransform="uppercase"` for uppercase text.

<!-- eui-story id="display-euititle--uppercase" label="EuiTitle uppercase" height="56" -->

## Guidelines

### Small titles

Use `xxxs` only when the title is inconsequential, like a label.

## API

<!-- eui-api definitions="EuiTitle:title/title" -->

## Related guidance

- [Text](/docs/components/text/)
