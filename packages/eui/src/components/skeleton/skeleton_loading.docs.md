---
title: Skeleton loading
description: 'Switch a group of skeletons to loaded content with one screen reader announcement.'
docs_path: skeleton-loading
---

# Skeleton loading

`EuiSkeletonLoading` is a light wrapper around the [EuiSkeleton](/docs/components/skeleton/) components. It handles loading accessibility and flips between skeleton content and loaded content.

<!-- eui-story id="display-euiskeletonloading-euiskeletonloading--documentation" label="EuiSkeletonLoading" height="136" controls="isLoading" -->

## Usage

### Combining multiple skeletons

When you toggle several skeletons to their loaded state at the same time, each one queues its own screen reader announcement. This can be annoying for screen reader users.

To avoid this, use `EuiSkeletonLoading` with one parent-level `isLoading`. Pass the skeletons as `loadingContent` and the real content as `loadedContent`. The `EuiSkeleton` children in `loadingContent` must not have their own `isLoading` prop or children.

## Guidelines

### Accessible names

:::{accessibility}
Set `contentAriaLabel` to describe what is loading. Screen readers read "Loading ..." and "Loaded ...". Without it, a page with several loading sections announces unhelpful messages.
:::

### Announcements

The default is `announceLoadedStatus` on and `announceLoadingStatus` off, for a page that starts as loading. To change this, see [customizing screen reader announcements](/docs/components/skeleton/) on the skeleton page. The same props, `announceLoadingStatus`, `announceLoadedStatus` and `ariaLiveProps`, work here.

## API

<!-- eui-api definitions="EuiSkeletonLoading:skeleton/skeleton_loading" -->

## Related guidance

- [Skeleton](/docs/components/skeleton/)
