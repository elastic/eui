---
title: Aspect ratio
description: 'Resizes a single block-level child to a fixed ratio, such as an embedded video.'
docs_path: aspect-ratio
---

# Aspect ratio

`EuiAspectRatio` responsively resizes one block-level child to a given ratio. Use it for embeds like YouTube iframes that start with a fixed size.

<!-- eui-story id="display-euiaspectratio--playground" label="EuiAspectRatio" height="364" controls="height,width" -->

## Usage

### Setting the ratio

Set `width` and `height` to the ratio. For example, `16` and `9` is a widescreen video, and `4` and `3` is a standard one. The child fills the available width and its height follows the ratio, so it resizes responsively.

### Maximum width

Set `maxWidth` to limit how far the child stretches. Without it, the child takes the full width of its container. The first example above sets `maxWidth` to `100%`.

<!-- eui-story id="display-euiaspectratio--max-width" label="Max width" height="197" -->

### Child element

Pass a single block-level child element. It is usually an `iframe` for an embed that starts with a fixed size, like a YouTube video.

<!-- eui-story id="display-euiaspectratio--embed" label="Embed" height="312" -->

:::{warning}
In some cases, aspect ratio sizing may not be supported by the embed. This component only works with embeds that do, like YouTube.
:::

## Guidelines

### Images

For images, use the CSS [`object-fit`](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit) property instead of this component.

## API

<!-- eui-api definitions="EuiAspectRatio:aspect_ratio/aspect_ratio" -->
