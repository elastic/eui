---
title: Icon tip
description: 'An icon with a tooltip that explains options, controls or parts of the UI.'
docs_path: icon-tip
---

# Icon tip

`EuiIconTip` is an icon that shows a tooltip on hover or focus. Use it to explain options, other controls or parts of the interface.

<!-- eui-story id="display-euiicontip--basic" label="EuiIconTip" height="120" controls="content,position,size" -->

## Usage

### Content and icon

`EuiIconTip` accepts all the same props as `EuiToolTip`. For convenience, you can also set the optional icon `size`, `type` and `color`, and pass `iconProps` to the icon. Set `aria-label` to describe the icon, since it has no visible text.

<!-- eui-story id="display-euiicontip--with-custom-icon" label="EuiIconTip custom icon" height="24" -->

### Aligning with text

Pass a position utility class, such as `eui-alignTop`, through `iconProps` to shift the icon for better alignment with text. The example below shows both.

<!-- eui-story id="display-euiicontip--alignment" label="EuiIconTip alignment" height="120" -->

## Guidelines

### Explanations

When possible, show explanations inline in the UI. Hide them behind an `EuiIconTip` only as a last resort.

### Content

Keep content to short, plain text. Use a [popover](/docs/components/popover/) for interactive content. See the [tooltip accessibility requirements](/docs/components/tooltip/#accessibility-requirements).

## API

<!-- eui-api definitions="EuiIconTip:tool_tip/icon_tip" -->

## Related guidance

- [Tooltip](/docs/components/tooltip/)
- [Popover](/docs/components/popover/)
