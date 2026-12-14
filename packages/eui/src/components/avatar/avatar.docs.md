---
title: Avatar
description: 'A round or square mark that represents a user or a space, shown as initials, an image or an icon.'
docs_path: avatar
---

# Avatar

`EuiAvatar` represents a user or a space. It shows initials, an image or an icon. By default, background colors come from the visualization color set. Pass a hex value to `color` to override.

<!-- eui-story id="display-euiavatar--documentation" label="EuiAvatar" height="68" controls="size,type" -->

## Types

Use `type` to set the shape. `"user"` (default) is for people. `"space"` is for workspaces.

## Usage

### Content

`name` is required. It becomes the `aria-label` and the tooltip text.

Initials come from `name`: the first character of each word, at most 2 characters. Change them with `initials`, `initialsLength` and `casing`. The result is still at most 2 characters.

Use `imageUrl` to show an image instead of initials.

Use `iconType` to show an icon. Customize it with `iconSize` and `iconColor`. Pass `iconColor={null}` to keep the icon's own colors, for example a logo.

### Interactivity

The avatar is not interactive and is not a focus stop.

Use `isDisabled` when the avatar sits inside a disabled element. It only changes the look.

## Guidelines

With a custom `color`, make sure the text or icon has enough contrast. Match `iconColor` to the background.

## API

<!-- eui-api definitions="EuiAvatar:avatar/avatar" -->
