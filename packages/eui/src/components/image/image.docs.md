---
title: Image
description: 'Places a static image in a page with an optional caption.'
docs_path: image
---

# Image

`EuiImage` places a static image in a page, with an optional caption, shadow and fullscreen view.

<!-- eui-story id="display-euiimage--basic" label="EuiImage" height="420" controls="allowFullScreen,hasShadow,size" -->

## Usage

### Sizes

Pass `size` one of `s`, `m`, `l`, `xl`, `original`, `fullWidth`, a number or a string. The size sets the maximum length of the longest edge of the image, whether that is the height or the width, and scales the image. Only the named sizes also increase the size of a smaller image.

### Click an image for a fullscreen version

Set `allowFullScreen` to make the image clickable and show a fullscreen version. Set `fullScreenIconColor="dark"` to change the icon color for better contrast on a light image.

### Supporting SVG images

An SVG source without a defined width or `viewBox` may not show. This is correct behavior under the SVG spec. To show an SVG that lacks a defined size, set `size`. If you also use `allowFullScreen`, add a `width` prop too.

<!-- eui-story id="display-euiimage--svg-without-size" label="EuiImage SVG" height="178" -->

### Float images within text

Inside `EuiText` you can float an image with `float`. Almost always, pair it with `margin` to give space around the image. When used with a float, the margins adjust to the position of the float.

:::{warning} Be careful with floats
Floats should only be used on images within **large** bodies of text. Specifically, we only suggest using them with `EuiText` which automatically clears floats.
:::

<!-- eui-story id="display-euiimage--float" label="EuiImage float" height="188" width="768" -->

## Guidelines

### Alt text

Always set `alt`. When an image is decorative, or the surrounding text or caption already describes it well, pass an empty `""` string. For example, a portrait whose caption says who it shows needs no alt text. An image that shows random content has no meaningful alt text to generate.

When the image is not already described, the alt text should help non-visual users understand the purpose of the image in the context of the whole page. A chart image, for example, needs alt text that gives its data.

:::{tip} Writing meaningful image alt text
Write alt text that explains the purpose of the image in the page. When an image is decorative, or nearby text already describes it well, pass an empty `""` string instead.
:::

See [WebAIM](https://webaim.org/techniques/alttext/) for how to write effective alt text.

## API

<!-- eui-api definitions="EuiImage:image/image" -->
