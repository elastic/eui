---
title: Bottom bar
description: 'A dark bar affixed to the bottom of the page, usually filled with buttons.'
docs_path: bottom-bar
---

# Bottom bar

`EuiBottomBar` is a simple wrapper that does nothing but affix a dark bar, usually filled with buttons, to the bottom of the page. Use it when you have really long pages or complicated, multi-page forms.

:::{tip}
`EuiPageTemplate` offers a quick way to [apply a bottom bar to your page layouts](/docs/components/page-template/).
:::

<!-- eui-story id="layout-euibottombar--playground" label="EuiBottomBar" height="63" width="768" controls="paddingSize" -->

## Usage

### Padding

Like many other wrapper components, `EuiBottomBar` accepts a `paddingSize` prop. It can be set to `s`, `m` (default), `l` or `none`.

<!-- eui-story id="layout-euibottombar--padding" label="EuiBottomBar padding" height="100" width="768" controls="paddingSize" -->

### Positions

Bottom bars default to a fixed position, in a portal at the bottom of the browser window. Use `position` to change this:

- `fixed` (default): renders in a portal at the bottom of the window.
- `sticky`: renders in place, but sticks to the window only as the window edge nears.
- `static`: reverts to default DOM behavior.

The example below scrolls a `sticky` bar inside a container.

<!-- eui-story id="layout-euibottombar--sticky" label="EuiBottomBar nested" height="228" -->

You can also apply a different set of positioning locations by adjusting the `top`, `right`, `bottom` and `left` props.

### Displacement

`affordForDisplacement` (default `true`) determines whether the component makes room for itself by adding bottom padding, equal to its own height, to the document `<body>` element. This keeps the bar from covering content.

Setting it to `false` can be useful to minimize scrollbar visibility, but the bottom bar will then overlap body content.

<!-- eui-story id="layout-euibottombar--displacement" label="EuiBottomBar without displacement" height="63" width="768" controls="affordForDisplacement" -->

### Relative positioning

When `affordForDisplacement` is enabled and the bottom bar is positioned as `fixed`, `EuiBottomBar` automatically sets a global CSS variable. Use it to position other fixed elements in your application relative to the bottom bar's height:

- `--euiBottomBarOffset`: set when `affordForDisplacement={true}` and `position="fixed"`.

The variable is updated automatically when the bottom bar resizes, and removed when the bottom bar is closed.

```css
.custom-fixed-footer {
  /* Adjust footer position when bottom bar is visible */
  padding-bottom: var(--euiBottomBarOffset, 0);
}
```

## Guidelines

### Forms

For forms, only show the bar when the form is in a savable state.

### Accessibility

Set `landmarkHeading` to change the screen reader heading (default "Page level controls").

## API

<!-- eui-api definitions="EuiBottomBar:bottom_bar/bottom_bar" -->

## Related guidance

- [Page template](/docs/components/page-template/)
