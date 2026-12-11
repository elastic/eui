---
title: Link
description: 'An anchor or button styled to sit inside text, with safe and accessible defaults.'
docs_path: link
---

# Link

`EuiLink` is an anchor or button designed to display well inside a block of text. It adds link styling and keeps links accessible.

<!-- eui-story id="navigation-euilink--documentation" label="EuiLink" height="44" -->

## Usage

- With `href`, it renders an anchor. With only `onClick`, it renders a button.
- `target="_blank"` sets `external` and shows an icon that a new window opens. Set `external` by hand if you handle the target another way.
- `color` takes the named link colors. Use `ghost` only on dark backgrounds. It is always white.
- A link with `onClick` and no `href` can be `disabled`. It stops the click and loses link styling, so it inherits the surrounding text color.
- An `href` with the `javascript:` protocol disables the link. This guards against XSS. Other components with `href` do the same.

## Guidelines

- Use a link to navigate. Use `EuiButton` for actions.

## API

<!-- eui-api definitions="EuiLink:link/link" -->

## Related guidance

- [Button](/docs/components/button/)
