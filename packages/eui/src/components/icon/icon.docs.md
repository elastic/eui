---
title: Icon
description: 'Renders EUI glyphs, logos, tokens and custom SVGs.'
docs_path: icon
---

# Icon

`EuiIcon` renders the icon sets EUI ships. The `type` prop takes an icon name, a path or URL to an SVG, or a React element.

<!-- eui-story id="display-euiicon--documentation" label="EuiIcon" height="45" -->

## Usage

- Glyphs are small, single-color icons. Use the default `size="m"`.
- Elastic logos are for Elastic products or references to them. They support `ghost` and `text` colors, which make them a solid shape.
- App and machine learning icons are two-tone and made for `32x32` or larger. Use `size="xl"`.
- Icons inherit the text color. Set `color` to a named EUI color or a CSS color. Prefer named colors unless the user picks the color, for example in a chart.
- Use `color="inherit"` to make a two-tone icon match the parent text color.
- Custom SVGs need a square canvas, ideally `16x16` or `32x32`. For simple glyphs, remove all `fill` attributes.
- Any component with an `iconType` prop accepts custom SVGs.
- Icons prefixed with `token` are made for `EuiToken`. `EuiToken` accepts any icon type and lets you set `shape`, `size`, `color` and `fill`.
- Outside React, use the raw SVGs in `@elastic/eui/dist/svgs/` or the `@elastic/eui/dist/eui-icons.json` manifest. Use the manifest only on the server or at build time. In client code it inlines every SVG into your bundle.
- To add a glyph, follow the [icon creation guide](https://github.com/elastic/eui/blob/main/wiki/contributing-to-eui/developing/creating-icons.md).

## Guidelines

- Set `title` to describe the icon. Without a `title`, the icon is decorative and gets `aria-hidden=true`.
- An SVG imported as a React component does not support `title`. Use `aria-label` instead.

## API

<!-- eui-api definitions="EuiIcon:icon/icon" -->

## Related guidance

- [Button icon](/docs/components/button-icon/)
