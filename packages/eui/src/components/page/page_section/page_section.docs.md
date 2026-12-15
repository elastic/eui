---
title: Page section
description: 'Stackable panel for sections of page content.'
docs_path: page-section
---

# Page section

`EuiPageSection` is a stackable component that is essentially an `EuiPanel` with props for quickly creating common page usages. It is meant to be a direct descendant of `EuiPageBody`.

<!-- eui-story id="layout-euipage-euipagesection--basic" label="EuiPageSection" height="93" controls="bottomBorder,paddingSize" -->

## Usage

### Sizing

`grow` makes the section fill the height of its container when the parent is a flex group. It is `false` by default, so leave it off for content you don't want to stretch. Use `restrictWidth` to limit the width.

<!-- eui-story id="layout-euipage-euipagesection--grow" label="EuiPageSection grow" height="268" -->

<!-- eui-story id="layout-euipage-euipagesection--restrict-width" label="EuiPageSection restrictWidth" height="124" -->

### Alignment

`alignment` positions the content: `top`, `center` or `horizontalCenter`.

<!-- eui-story id="layout-euipage-euipagesection--alignment" label="EuiPageSection alignment" height="188" controls="alignment" -->

### Dividers

Use `bottomBorder` to create dividers between contents. `'extended'` makes the border touch the sides of the parent.

### Other page parts

`EuiPageHeader` accepts similar border, width and padding props as `EuiPageSection`.

## Guidelines

### Colors

Keep the main content in a `plain` colored section. Sections are `transparent` by default. See [Page](/docs/components/page/) for the combinations of sidebar, header, body, section and empty prompt.

## API

<!-- eui-api definitions="EuiPageSection:page/page_section/page_section" -->

## Related guidance

- [Page](/docs/components/page/)
- [Page body](/docs/components/page-body/)
- [Page header](/docs/components/page-header/)
- [Panel](/docs/components/panel/)
