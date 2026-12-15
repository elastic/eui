---
title: Illustration
description: 'Renders theme-aware SVG illustrations from the eui-illustrations package.'
docs_path: illustration
---

# Illustration

`EuiIllustration` renders theme-adaptive SVGs. Each illustration asset ships a `light` and a `dark` variant, and the component inlines the one that matches the current color mode. Toggle the color mode to see it change.

<!-- eui-story id="display-euiillustration--playground" snippet_id="display-euiillustration--basic" label="EuiIllustration" height="268" controls="type" -->

## Usage

### Choosing an asset

Pass an asset from `@elastic/eui-illustrations` to `type`, for example `import { dashboard } from '@elastic/eui-illustrations'`. The component picks the matching color-mode variant automatically.

The package is a standalone one, versioned and published independently from `@elastic/eui`. The catalog can grow and change without an `@elastic/eui` release. It exports every asset by name and as the `illustrations` object, so you can search or list the full catalog from the package.

Only pass trusted, package-authored SVGs to `type`. The markup is inlined as-is.

### Width

The SVG fills the width of its container. Set `fullWidth={false}` to keep its intrinsic width. To limit the size, constrain the container, for example with a `max-width`.

<!-- eui-story id="display-euiillustration--constrained-width" label="EuiIllustration in a narrow container" height="268" width="768" -->

## Guidelines

### Alt text

The accessible label defaults to the illustration's `title`. Provide a more specific `alt` when the illustration conveys meaning. Pass `alt=""` to mark it as purely decorative, which hides it from assistive technology.

:::{accessibility} Accessibility recommendation
The accessible label defaults to the illustration's `title`. Provide a more specific `alt` when the illustration conveys meaning or pass `alt=""` to mark it as purely decorative (it will be hidden from assistive technology).
:::

## API

<!-- eui-api definitions="EuiIllustration:illustration/illustration" -->

## Related guidance

- [Empty prompt](/docs/components/empty-prompt/)
