---
title: Loading dots
description: 'A dot grid loader that settles on the Elastic logo or your own content.'
docs_path: loading-dots
---

# Loading dots

`EuiLoadingDots` is a loading indicator for agent activity. The dot grid is the loading state. The Elastic logo, or `children`, is the settled state.

<!-- eui-story id="display-euiloadingdots--documentation" label="EuiLoadingDots" height="68" -->

## Usage

- `type="elastic"` settles on the Elastic logo. `type="default"` settles on `children`, usually an avatar.
- Set `isLoading` to `false` when loading ends. It finishes from the dot grid and stays settled.
- Set `isIndeterminate` to show only the animated dot grid.
- Use `size` `m`, `l` or `xl`.
- Set `dotsDuration` to change how long the grid stays up on each loop.

## Accessibility

- It has the `progressbar` role while loading. Screen readers hear when it finishes.
- Set `aria-label` to say what is loading or who it belongs to. It also names the settled logo.

## API

<!-- eui-api definitions="EuiLoadingDots:loading/loading_dots" -->

## Related guidance

- [Loading elastic](/docs/components/loading-elastic/)
- [Loading spinner](/docs/components/loading-spinner/)
