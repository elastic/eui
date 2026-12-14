---
title: Image
description: 'Places a static image in a page with an optional caption.'
docs_path: image
---

# Image

`EuiImage` places a static image in a page, with an optional caption, shadow and fullscreen view.

<!-- eui-story id="display-euiimage--documentation" label="EuiImage" height="420" controls="allowFullScreen,hasShadow,size" -->

## Usage

### Size

`size` sets the maximum length of the longest edge. It accepts `s`, `m`, `l`, `xl`, `original`, `fullWidth`, a number or a string. Only the named sizes also enlarge a smaller image.

SVG sources without a width or viewBox may not show. Set `size`. With `allowFullScreen`, also set `width`.

### Fullscreen

Set `allowFullScreen` to open a larger version on click. Use `fullScreenIconColor="dark"` on light images for better contrast.

### Floating images

Use `float` with `margin` to float an image.

:::{warning} Be careful with floats
Floats should only be used on images within **large** bodies of text. Specifically, we only suggest using them with `EuiText` which automatically clears floats.
:::

<!-- eui-story id="display-euiimage--documentation-float" label="EuiImage float" height="188" width="768" -->

## Guidelines

### Alt text

Always set `alt`.

:::{tip} Writing meaningful image alt text
Write alt text that explains the purpose of the image in the page. When an image is decorative, or nearby text already describes it well, pass an empty `""` string instead.
:::

See [WebAIM](https://webaim.org/techniques/alttext/) for how to write alt text.

## API

<!-- eui-api definitions="EuiImage:image/image" -->
