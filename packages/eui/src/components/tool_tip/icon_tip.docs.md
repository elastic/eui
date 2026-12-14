---
title: Icon tip
description: 'An icon with a tooltip that explains options, controls or parts of the UI.'
docs_path: icon-tip
---

# Icon tip

`EuiIconTip` is an icon that shows a tooltip on hover or focus. Use it to explain options, other controls or parts of the interface.

<!-- eui-story id="display-euiicontip--documentation" label="EuiIconTip" height="120" controls="content,position,size" -->

## Usage

### Content and icon

It accepts all `EuiToolTip` props, plus `type`, `size`, `color` and `iconProps` for the icon. Set `aria-label` to describe the icon, since it has no visible text.

### Aligning with text

Use an `iconProps` position utility class, such as `eui-alignTop`, to align the icon with text. The example below shows both.

<!-- eui-story id="display-euiicontip--documentation-alignment" label="EuiIconTip alignment" height="120" -->

## Guidelines

Show explanations inline when you can. Use an icon tip as a last resort.

Keep content to short, plain text. Use a [popover](/docs/components/popover/) for interactive content.

## API

<!-- eui-api definitions="EuiIconTip:tool_tip/icon_tip" -->

## Related guidance

- [Tooltip](/docs/components/tooltip/)
- [Popover](/docs/components/popover/)
