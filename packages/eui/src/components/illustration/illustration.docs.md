---
title: Illustration
description: 'Renders theme-aware SVG illustrations from the eui-illustrations package.'
docs_path: illustration
---

# Illustration

`EuiIllustration` renders an illustration asset. Each asset has a `light` and a `dark` variant, and the component inlines the one that matches the color mode.

<!-- eui-story id="display-euiillustration--documentation" label="EuiIllustration" height="268" -->

## Usage

### Choosing an asset

Pass an asset from `@elastic/eui-illustrations` to `type`. The package is versioned and published separately from `@elastic/eui`, so the catalog can change without an EUI release.

### Width

The SVG fills its container width. Set `fullWidth={false}` to keep its intrinsic width.

## Guidelines

### Alt text

:::{accessibility} Accessibility recommendation
The accessible label defaults to the illustration's `title`. Provide a more specific `alt` when the illustration conveys meaning or pass `alt=""` to mark it as purely decorative (it will be hidden from assistive technology).
:::

## API

<!-- eui-api definitions="EuiIllustration:illustration/illustration" -->

## Related guidance

- [Empty prompt](/docs/components/empty-prompt/)
