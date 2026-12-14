---
title: Aspect ratio
description: 'Resizes a single block-level child to a fixed ratio, such as an embedded video.'
docs_path: aspect-ratio
---

# Aspect ratio

`EuiAspectRatio` responsively resizes one block-level child to a given ratio. Use it for embeds like YouTube iframes that start with a fixed size.

<!-- eui-story id="display-euiaspectratio--documentation" label="EuiAspectRatio" height="340" controls="height,width" -->

## Usage

### Setting the ratio

Set `width` and `height` to the ratio, for example `16` and `9`. Set `maxWidth` to cap the width.

### Child elements

Pass a single child element.

:::{warning}
Some embeds don't support aspect ratio sizing. This component only works with embeds that do, like YouTube.
:::

## Guidelines

For images, use the CSS `object-fit` property instead of this component.

## API

<!-- eui-api definitions="EuiAspectRatio:aspect_ratio/aspect_ratio" -->
