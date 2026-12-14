---
title: Skeleton
description: 'Placeholder shapes for content that has not loaded yet: text, title, circle and rectangle.'
docs_path: skeleton
---

# Skeleton

The skeleton components are placeholders for content that is still loading. They preview the layout, avoid layout shifts and announce to screen readers when the content has loaded.

<!-- eui-story id="display-euiskeletonloading-euiskeletontext--documentation" label="EuiSkeletonText" height="100" controls="lines,size" -->

## Types

- `EuiSkeletonText` is a placeholder for 1 to 10 `lines` of text. Set `size` to match the `EuiText` it replaces.
- `EuiSkeletonTitle` is a placeholder for a heading. Set `size` to match the `EuiTitle`.
- `EuiSkeletonCircle` is a circular placeholder, mainly for avatars.
- `EuiSkeletonRectangle` is a customizable shape. Set `width`, `height` and `borderRadius` to match the content.

## Usage

### Loading state

Wrap the real content as `children` and toggle `isLoading`. While loading, the skeleton is shown. When done, the children render.

<!-- eui-story id="display-euiskeletonloading-euiskeletontext--documentation-loading" label="EuiSkeletonText loading" height="165" -->

To load several skeletons together, use [skeleton loading](/docs/components/skeleton-loading/) instead of an `isLoading` on each one.

## Guidelines

### Accessible names

:::{accessibility}
Always set `contentAriaLabel` to describe what is loading. Without it, several skeletons can announce a row of unhelpful "Loaded" messages.
:::

### Announcements

Skeletons assume the page starts as loading and then loads. The default is `announceLoadedStatus` on and `announceLoadingStatus` off.

If content switches back to loading, set `announceLoadingStatus` to `true`. Set `announceLoadedStatus` to `false` to skip the loaded message. `ariaLiveProps` passes any `EuiScreenReaderLive` props to the announcement region.

## API

<!-- eui-api definitions="EuiSkeletonText:skeleton/skeleton_text,EuiSkeletonTitle:skeleton/skeleton_title,EuiSkeletonCircle:skeleton/skeleton_circle,EuiSkeletonRectangle:skeleton/skeleton_rectangle" -->

## Related guidance

- [Skeleton loading](/docs/components/skeleton-loading/)
