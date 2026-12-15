---
title: Link
description: 'An anchor or button styled to sit inside text, with safe and accessible defaults.'
docs_path: link
---

# Link

`EuiLink` is an anchor or button styled to sit inside a block of text. It adds link styling and keeps links accessible.

<!-- eui-story id="navigation-euilink--playground" label="EuiLink" height="44" controls="color,external" -->

## Usage

### Anchors and buttons

`EuiLink` is any anchor or button that displays well inside a block of text. With `href`, it renders an anchor. With only `onClick`, it renders a button. With both, it renders an anchor and calls `onClick` on click.

<!-- eui-story id="navigation-euilink--as-button" label="As button" height="45" -->

### External links

`target="_blank"` sets `external` to `true`. This shows an icon that tells users a new window opens. Set `external` yourself if you handle the target another way.

<!-- eui-story id="navigation-euilink--open-in-new-window" label="Open in new window" height="44" -->

### Coloring links

Like the other [button components](/docs/components/button/), links take a `color`: `primary`, `subdued`, `success`, `accent`, `danger`, `warning`, `text` (default) or `ghost`.

`ghost` always creates a white link, so use it only on dark backgrounds, regardless of the color mode.

<!-- eui-story id="navigation-euilink--colors" label="Colors" height="45" -->

### Disabled links

A link with `onClick` and no `href` can be `disabled`. It stops the click, loses link styling and takes the color of the surrounding text.

<!-- eui-story id="navigation-euilink--disabled" label="Disabled" height="45" -->

### Link validation

An `href` with the `javascript:` protocol disables the link. This helps protect your app from cross-site scripting (XSS) attacks and mirrors React's planned behavior of not rendering `javascript:` links. Other components with an `href` prop do the same.

## Guidelines

Use a link to navigate. Use [button](/docs/components/button/) for actions.

## API

<!-- eui-api definitions="EuiLink:link/link" -->

## Related guidance

- [Button](/docs/components/button/)
