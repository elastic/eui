---
title: Avatar
description: 'A round or square mark that represents a user or a space, shown as initials, an image or an icon.'
docs_path: avatar
---

# Avatar

`EuiAvatar` represents a user or a space. It shows initials, an image or an icon. By default, background colors come from the visualization color set. Pass a hex value to `color` to override.

<!-- eui-story id="display-euiavatar--playground" label="EuiAvatar" height="68" controls="size,type" -->

## Types

The avatar `type` mainly defines the shape. It is `"user"` (default) for people, or `"space"` for workspaces.

## Usage

### Initials

The initials try to be smart based on `name`. If the name contains spaces, the avatar shows the first character of each word. It always shows at most 2 characters.

Customize them with `initialsLength` (`1` or `2`), `initials` or `casing`. The avatar still shows at most 2 characters. `casing` is `uppercase` by default for users and `none` for spaces, which keeps the casing of `name` or `initials`.

<!-- eui-story id="display-euiavatar--initials" label="EuiAvatar initials" height="60" controls="casing,initialsLength" -->

### Images

Use `imageUrl` to show an image instead of initials.

<!-- eui-story id="display-euiavatar--with-image" label="EuiAvatar image" height="60" -->

### Icons

Use `iconType` to show an icon instead of initials or an image. When you only pass `iconType`, the icon size and color follow the other `EuiAvatar` props. To set them yourself, pass `iconSize` and `iconColor`.

If the icon has several or custom colors, like a logo, pass `iconColor={null}` to keep its own colors. Otherwise it gets a variant with acceptable contrast. In that case, also give the avatar a background `color` that works with the icon's color.

<!-- eui-story id="display-euiavatar--with-icon" label="EuiAvatar icon" height="60" -->

### Colors and sizes

By default, background colors come from the visualization color set. Pass a hex value to `color` to override. Use `'plain'` for an empty shade or `'subdued'` for a light gray one. Set `size` to `s`, `m`, `l` or `xl`.

<!-- eui-story id="display-euiavatar--custom-color-and-size" label="EuiAvatar color and size" height="92" controls="color,size" -->

### Disabled

`EuiAvatar` has no interactive behavior itself. To show a disabled avatar, set `isDisabled` when it sits inside a disabled element. It only changes the look.

<!-- eui-story id="display-euiavatar--disabled" label="EuiAvatar disabled" height="60" controls="isDisabled" -->

## Guidelines

### Accessibility

:::{accessibility} Accessibility note
The `name` prop provides a meaningful label for both assistive technology (`aria-label`) and sighted users (tooltip content). The avatar itself is not interactive and is not a keyboard focus stop.
:::

`name` is required, so always pass a meaningful value.

### Contrast

With a custom `color`, make sure the text or icon has enough contrast. Match `iconColor` to the background.

## API

<!-- eui-api definitions="EuiAvatar:avatar/avatar" -->
