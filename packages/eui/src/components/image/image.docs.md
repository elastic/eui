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

Use `float` with `margin` only inside large bodies of text, ideally `EuiText`, which clears floats.

## Guidelines

### Alt text

Always set `alt`. Write text that explains the purpose of the image in the page context. Use `alt=""` when the image is decorative or fully described by its caption or nearby text.

See [WebAIM](https://webaim.org/techniques/alttext/) for how to write alt text.

## API

<!-- eui-api definitions="EuiImage:image/image" -->
