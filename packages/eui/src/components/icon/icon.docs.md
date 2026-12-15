---
title: Icon
description: 'Renders EUI glyphs, logos, tokens and custom SVGs.'
docs_path: icon
---

# Icon

`EuiIcon` renders the icon sets EUI ships, or your own SVG. The `type` prop takes an icon name, a path or URL to an SVG, or a React element.

<!-- eui-story id="display-euiicon--basic" label="EuiIcon" height="45" controls="color,size" -->

## Types

The `type` prop accepts an icon name from one of the sets below, a location of a custom SVG asset, or a React element.

### Glyphs

Glyphs are small, monochromatic icons that should typically use the default size of `size="m"`. They are named after their appearance or the action they represent, for example `star` or `play`.

To contribute a glyph, follow the [icon creation guide](https://github.com/elastic/eui/blob/main/wiki/contributing-to-eui/developing/creating-icons.md).

### Elastic logos

These logos are restricted to Elastic products or references to Elastic products. They are multi-color. Some internal paths have the class `.euiIcon__fillNegative` to flip colors in dark mode. The only other colors most of them support are `ghost` and `text`, which turn them into a solid shape.

<!-- eui-story id="display-euiicon--elastic-logo" label="Elastic logo" height="32" -->

### App logos

App logos are logos for Elastic apps and can contain multiple colors. The Elastic Design team usually creates them. They are not meant to be used outside of Elastic because they represent Elastic apps. They are usually displayed at `32x32` (`size="xl"`) or larger.

The app icons are a subset of what the [Elastic Design team provides](https://brand.elastic.co/302f66895/p/031452-icons). If you need an icon from that set that EUI does not provide, open a [feature request](https://github.com/elastic/eui/issues) for the EUI team.

<!-- eui-story id="display-euiicon--app-logo" label="App logo" height="60" -->

### Machine learning icons

Machine learning has specific icons for job creation. They are made for `32x32` (`size="xl"`).

<!-- eui-story id="display-euiicon--machine-learning-icon" label="Machine learning icon" height="60" -->

### Tokens

Icons prefixed with `token` are made for `EuiToken`. See Usage for details.

## Usage

### Sizes

Use `size` to size the icon. Options are `s`, `m`, `l`, `xl`, `xxl` and `original`. `m` is the default and outputs a `16x16` icon. `original` keeps the size of the SVG. Every other size assumes the SVG sits on a square viewbox.

<!-- eui-story id="display-euiicon--sizes" label="Icon sizes" height="60" controls="size" -->

### Color

Icons inherit the text color by default. Set `color` to a named EUI color or to any valid [CSS color](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value), which is passed down as the inline-style `fill` property. The named colors are `default`, `primary`, `success`, `accent`, `warning`, `danger`, `text`, `subdued`, `ghost` and `inherit`. Prefer named colors unless the user picks the color, for example a chart color.

Two-tone icons, like the app icons, behave like normal glyphs when you set a color: the color is applied to all shapes. Use `color="inherit"` to make an icon match the parent text color.

<!-- eui-story id="display-euiicon--color" label="Icon color" height="45" controls="color" -->

### Custom SVGs

`type` accepts a valid icon name, a string (a URL or data URL of an SVG), or a React component that renders an SVG. Spread the component props onto the `svg` element so `size` works. Make sure a custom SVG sits on a square canvas, and preferably use one of EUI's sizes (`16x16` or `32x32`).

For simple glyphs, remove all `fill` attributes from the SVG, or the `color` prop has no effect. If you have complex logos that need to work with theming, use the CSS helpers, such as the `.euiIcon__fillNegative` class.

Any component with an `iconType` prop accepts custom SVGs.

<!-- eui-story id="display-euiicon--custom-svg" label="Custom SVG" height="60" -->

:::{warning} Important considerations when importing SVGs as components
When importing an SVG as a component, like `import { ReactComponent as ReactLogo } from './logo.svg';`, the component does not support the `title` prop. The `title` prop only works with EUI icons or SVGs imported as images or passed as a Data URL. Use `aria-label` instead.
:::

### Using icons outside of React

EUI publishes raw SVG files and a JSON manifest for consumers who need icons outside of the React component layer, for example to generate canvas images, produce CSS background images at build time, or render icons in non-React environments.

Individual SVG files are in `@elastic/eui/dist/svgs/`, for example `@elastic/eui/dist/svgs/accessibility.svg` and `@elastic/eui/dist/svgs/tokens/tokenAlias.svg`.

The JSON manifest `@elastic/eui/dist/eui-icons.json` maps icon file names to their raw SVG strings:

```js
import icons from '@elastic/eui/dist/eui-icons.json';

const svg = icons['accessibility']; // plain glyph
const tokenSvg = icons['tokens/tokenAlias']; // token icon
```

:::{warning} Server-side and build-time use only
`eui-icons.json` is intended for **server-side or build-time use** (e.g. Node.js scripts, SSR, canvas rasterization). Importing it in client-side code will inline all SVG strings into your JavaScript bundle.
:::

### Tokens

Tokens are most commonly used to visually signify field or code types. `EuiToken` accepts any valid `EuiIcon` as its `iconType`. Icons designed for `EuiToken` are prefixed with `token` in their name and have predefined styles.

<!-- eui-story id="display-euitoken--playground" label="EuiToken" height="47" -->

### Custom tokens

An `iconType` with the `token` prefix has predefined styles. You can pass any valid `iconType` instead. In both cases you can customize `shape`, `size`, `color` and `fill`:

- `<EuiToken iconType="tokenStruct" size="xs" color="gray" />`: a token icon with a custom size and color.
- `<EuiToken iconType="tokenStruct" fill="none" />`: no background fill.
- `<EuiToken iconType="tokenStruct" size="m" shape="circle" color="#b9f6c8" />`: a custom hex color.
- `<EuiToken iconType="faceHappy" />`: a non-token icon with the default styles.
- `<EuiToken iconType="faceHappy" size="l" color="euiColorVis7" shape="rectangle" fill="dark" />`: a non-token icon with a named color, shape and fill.

<!-- eui-story id="display-euitoken--custom" label="Custom token" height="63" controls="fill,shape,size" -->

## Guidelines

### Accessible names

Set `title` to describe the icon, based on how it is used. Without a `title`, the icon is considered purely decorative and defaults to `aria-hidden=true`.

:::{accessibility} Accessibility recommendation
If possible, provide a descriptive title based on the icon use. If no title is provided, the icon is considered purely decorative, and it will default to `aria-hidden=true`.
:::

## API

<!-- eui-api definitions="EuiIcon:icon/icon" -->

## Related guidance

- [Button icon](/docs/components/button-icon/)
