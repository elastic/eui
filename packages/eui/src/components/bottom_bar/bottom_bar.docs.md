---
title: Bottom bar
description: 'A dark bar affixed to the bottom of the page, usually filled with buttons.'
docs_path: bottom-bar
---

# Bottom bar

`EuiBottomBar` affixes a dark bar, usually filled with buttons, to the bottom of the page. Use it for very long pages or complicated multi-page forms.

<!-- eui-story id="layout-euibottombar--documentation" label="EuiBottomBar" height="120" -->

## Usage

- For forms, show it only when the form is in a savable state.
- `paddingSize` accepts `s`, `m` (default), `l` and `none`.
- `position` is `fixed` (default, in a portal at the bottom of the window), `sticky` (renders in place and sticks to the window edge as it nears) or `static` (normal DOM behavior).
- Adjust placement with `top`, `right`, `bottom` and `left`.
- `affordForDisplacement` (default `true`) adds bottom padding equal to the bar height on `<body>`, so the bar does not cover content. Set it to `false` to reduce scrollbars, at the cost of overlapping content.
- With `affordForDisplacement` and `position="fixed"`, `--euiBottomBarOffset` is set globally. Use it to offset other fixed elements, for example `padding-bottom: var(--euiBottomBarOffset, 0)`. It updates on resize and is removed when the bar closes.
- Set `landmarkHeading` to change the screen reader heading (default "Page level controls").
- `EuiPageTemplate` can show a bottom bar in your page layout.

## API

<!-- eui-api definitions="EuiBottomBar:bottom_bar/bottom_bar" -->

## Related guidance

- [Page template](/docs/components/page-template/)
