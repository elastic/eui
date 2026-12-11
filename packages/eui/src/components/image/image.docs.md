---
title: Image
description: 'Places a static image in a page with an optional caption.'
docs_path: image
---

# Image

`EuiImage` places a static image in a page, with an optional caption, shadow and fullscreen view.

<!-- eui-story id="display-euiimage--documentation" label="EuiImage" height="420" -->

## Usage

- Set `allowFullScreen` to make the image open a larger version on click. Use `fullScreenIconColor="dark"` on light images for better contrast.
- `size` sets the maximum length of the longest edge. Accepts `s`, `m`, `l`, `xl`, `original`, `fullWidth`, a number or a string. Only the named sizes also enlarge a smaller image.
- SVG sources without a width or viewBox may not show. Set `size`. With `allowFullScreen`, also set `width`.
- Use `float` with `margin` only inside large bodies of text, ideally `EuiText`, which clears floats.

## Guidelines

- Always set `alt`. Write text that explains the purpose of the image in the page context.
- Use an empty `alt=""` when the image is decorative or fully described by its caption or nearby text.
- See [WebAIM](https://webaim.org/techniques/alttext/) for how to write alt text.

## API

<!-- eui-api definitions="EuiImage:image/image" -->
