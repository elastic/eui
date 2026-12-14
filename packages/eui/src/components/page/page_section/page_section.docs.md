---
title: Page section
description: 'Stackable panel for sections of page content.'
docs_path: page-section
---

# Page section

`EuiPageSection` is an `EuiPanel` with props for common page usages. Use it as a direct child of `EuiPageBody`.

<!-- eui-story id="layout-euipage-euipagesection--documentation" label="EuiPageSection" height="93" controls="bottomBorder,paddingSize" -->

## Usage

### Sizing

Set `grow={false}` on content you don't want to stretch. `restrictWidth` limits the width. `alignment` positions the content.

### Dividers

`bottomBorder` creates dividers. `'extended'` makes the border touch the sides of the parent.

### Other page parts

`EuiPageHeader` accepts similar border, width and padding props.

## Guidelines

### Colors

Keep the main content in a `plain` colored section.

## API

<!-- eui-api definitions="EuiPageSection:page/page_section/page_section" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page body](/docs/components/page-body/)
- [Page header](/docs/components/page-header/)
- [Panel](/docs/components/panel/)
