---
title: Bottom bar
description: 'A dark bar affixed to the bottom of the page, usually filled with buttons.'
docs_path: bottom-bar
---

# Bottom bar

`EuiBottomBar` affixes a dark bar, usually filled with buttons, to the bottom of the page. Use it for very long pages or complicated multi-page forms.

<!-- eui-story id="layout-euibottombar--documentation" label="EuiBottomBar" height="79" width="768" controls="paddingSize" -->

## Usage

### Forms

For forms, show the bar only when the form is in a savable state.

### Position

`position` sets how the bar is placed:

- `fixed` (default): in a portal at the bottom of the window.
- `sticky`: renders in place and sticks to the window edge as it nears.
- `static`: normal DOM behavior.

The example below scrolls a `sticky` bar inside a container.

<!-- eui-story id="layout-euibottombar--documentation-sticky" label="EuiBottomBar nested" height="228" -->

Adjust placement with `top`, `right`, `bottom` and `left`.

### Space for content

`affordForDisplacement` (default `true`) adds bottom padding equal to the bar height on `<body>`, so the bar does not cover content. Set it to `false` to reduce scrollbars, at the cost of overlapping content.

With `affordForDisplacement` and `position="fixed"`, `--euiBottomBarOffset` is set globally. Use it to offset other fixed elements, for example `padding-bottom: var(--euiBottomBarOffset, 0)`. It updates on resize and is removed when the bar closes.

### Padding

`paddingSize` accepts `s`, `m` (default), `l` and `none`.

### Page layout

:::{tip}
`EuiPageTemplate` offers a quick way to [apply a bottom bar to your page layouts](/docs/components/page-template/).
:::

## Guidelines

### Accessibility

Set `landmarkHeading` to change the screen reader heading (default "Page level controls").

## API

<!-- eui-api definitions="EuiBottomBar:bottom_bar/bottom_bar" -->

## Related guidance

- [Page template](/docs/components/page-template/)
