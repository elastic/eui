---
title: Skeleton
description: 'Placeholder shapes for content that has not loaded yet: text, title, circle and rectangle.'
docs_path: skeleton
---

# Skeleton

The `EuiSkeleton` components are placeholders for content that has yet to load. They provide meaningful previews, avoid layout shifts and add accessible announcements for screen readers when content is done loading.

<!-- eui-story id="display-euiskeletonloading-euiskeletontext--playground" label="EuiSkeletonText" height="100" controls="lines,size" -->

:::{accessibility} Accessibility recommendation
Use the `contentAriaLabel` prop to describe the type of content that is loading to screen reader users. Without a descriptive label, and with multiple loading skeletons on the page, screen reader users may hear a row of "Loaded" messages with no indication of what loaded.
:::

## Types

### Text

Use `EuiSkeletonText` to display a placeholder for multiple lines of text. Set `lines` (1 to 10) for the number of lines, and `size` to match the `EuiText` it replaces (`xs`, `s`, `m` or `relative`).

### Title

Use `EuiSkeletonTitle` to display a placeholder for heading titles. Set `size` to match the `EuiTitle` it replaces.

<!-- eui-story id="display-euiskeletonloading-euiskeletontitle--playground" label="EuiSkeletonTitle" height="60" controls="size" -->

### Circle

Use `EuiSkeletonCircle` to display a circular preview, mainly for avatars. Set `size` (`s`, `m`, `l` or `xl`).

<!-- eui-story id="display-euiskeletonloading-euiskeletoncircle--playground" label="EuiSkeletonCircle" height="90" controls="size" -->

### Rectangle

Use `EuiSkeletonRectangle` to define a large, customizable shape. Set `width`, `height` and `borderRadius` (`s`, `m` or `none`) to match the content, for example an image or a card.

<!-- eui-story id="display-euiskeletonloading-euiskeletonrectangle--playground" label="EuiSkeletonRectangle" height="80" controls="borderRadius,height,width" -->

To load several skeletons together, use [skeleton loading](/docs/components/skeleton-loading/).

## Usage

### Loading state

Wrap the real content as `children` and toggle `isLoading`. While loading, the skeleton shows. When loading is done, the children render and screen readers announce that the content has loaded.

<!-- eui-story id="display-euiskeletonloading-euiskeletontext--toggle-loading" label="EuiSkeletonText loading" height="165" -->

Toggling several skeletons to their loaded state at the same time queues several screen reader announcements, which can be annoying. To avoid this, use [skeleton loading](/docs/components/skeleton-loading/) with one parent-level `isLoading`.

### Customizing screen reader announcements

The skeleton components assume that the page starts as loading and then transitions to loaded. The default screen reader experience is set up for this, with `announceLoadedStatus={true}`.

When that is not the case, for example when content transitions back to loading, customize which statuses are announced. Set `announceLoadingStatus` to `true` to announce the loading status, or `announceLoadedStatus` to `false` to skip the loaded status. For example, a form that submits and reloads data can announce loading but not loaded.

As an escape hatch, `ariaLiveProps` accepts any `EuiScreenReaderLive` props.

## API

<!-- eui-api definitions="EuiSkeletonText:skeleton/skeleton_text,EuiSkeletonTitle:skeleton/skeleton_title,EuiSkeletonCircle:skeleton/skeleton_circle,EuiSkeletonRectangle:skeleton/skeleton_rectangle" -->

## Related guidance

- [Skeleton loading](/docs/components/skeleton-loading/)
