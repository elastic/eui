---
title: Skeleton loading
description: 'Switch a group of skeletons to loaded content with one screen reader announcement.'
docs_path: skeleton-loading
---

# Skeleton loading

`EuiSkeletonLoading` is a light wrapper that flips between skeleton content and loaded content. It handles the loading accessibility for the whole group.

<!-- eui-story id="display-euiskeletonloading-euiskeletonloading--documentation" label="EuiSkeletonLoading" height="136" controls="isLoading" -->

## Usage

### Grouping skeletons

Use it when several skeletons load together. Toggling each skeleton on its own queues one screen reader announcement per skeleton.

### Loading and loaded content

Control one parent-level `isLoading`. Pass the skeletons as `loadingContent` and the real content as `loadedContent`. Skeletons inside `loadingContent` must not have their own `isLoading` or children.

## Guidelines

### Accessible names

:::{accessibility}
Set `contentAriaLabel` to describe what is loading. Screen readers read "Loading ..." and "Loaded ...".
:::

### Announcements

The default is `announceLoadedStatus` on and `announceLoadingStatus` off, for a page that starts as loading.

If content switches back to loading, set `announceLoadingStatus` to `true`. Set `announceLoadedStatus` to `false` to skip the loaded message. `ariaLiveProps` passes any `EuiScreenReaderLive` props to the announcement region.

## API

<!-- eui-api definitions="EuiSkeletonLoading:skeleton/skeleton_loading" -->

## Related guidance

- [Skeleton](/docs/components/skeleton/)
