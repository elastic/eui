---
title: Loading dots
description: 'A dot grid loader that settles on the Elastic logo or your own content.'
docs_path: loading-dots
---

# Loading dots

`EuiLoadingDots` is a loading indicator for agent activity. The dot grid is the loading state. The Elastic logo, or `children`, is the settled state.

<!-- eui-story id="display-euiloadingdots--basic" label="EuiLoadingDots" height="68" controls="isLoading,size" -->

## Types

Set `type` to choose the settled state. `elastic` settles on the Elastic logo. `default` settles on `children`, usually an avatar.

## Usage

### Finishing

Set `isLoading` to `false` when loading ends. The loader finishes from the dot grid and stays settled.

### Indeterminate loading

Set `isIndeterminate` to show only the animated dot grid, with no settled state. `children`, `dotsDuration` and `isLoading` have no effect in this mode.

<!-- eui-story id="display-euiloadingdots--indeterminate" label="EuiLoadingDots indeterminate" height="68" -->

### Timing

Set `dotsDuration` to change how long the grid stays up on each loop.

<!-- eui-story id="display-euiloadingdots--with-dots-duration" label="EuiLoadingDots dots duration" height="68" controls="dotsDuration" -->

## Guidelines

### Accessibility

While loading, the loader has the `progressbar` role. Screen readers hear when it finishes.

Set `aria-label` to say what is loading or who it belongs to. It also names the settled logo. Without it, the settled Elastic logo is hidden.

## API

<!-- eui-api definitions="EuiLoadingDots:loading/loading_dots" -->

## Related guidance

- [Loading elastic](/docs/components/loading-elastic/)
- [Loading spinner](/docs/components/loading-spinner/)
