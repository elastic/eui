---
title: Link
description: 'An anchor or button styled to sit inside text, with safe and accessible defaults.'
docs_path: link
---

# Link

`EuiLink` is an anchor or button styled to sit inside a block of text. It adds link styling and keeps links accessible.

<!-- eui-story id="navigation-euilink--documentation" label="EuiLink" height="44" controls="color,external" -->

## Usage

### Anchors and buttons

With `href`, `EuiLink` renders an anchor. With only `onClick`, it renders a button.

### New windows

`target="_blank"` sets `external`, which shows an icon that tells users a new window opens. Set `external` yourself if you handle the target another way.

### Colors

`ghost` is always white, so use it only on dark backgrounds.

### Disabled links

A link with `onClick` and no `href` can be `disabled`. It stops the click, loses link styling and takes the surrounding text color.

### Unsafe URLs

An `href` with the `javascript:` protocol disables the link. This guards against XSS. Other components with `href` do the same.

## Guidelines

Use a link to navigate. Use `EuiButton` for actions.

## API

<!-- eui-api definitions="EuiLink:link/link" -->

## Related guidance

- [Button](/docs/components/button/)
