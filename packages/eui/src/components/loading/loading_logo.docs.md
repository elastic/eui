---
title: Loading logo
description: 'A loading indicator that shows an Elastic logo.'
docs_path: loading-logo
---

# Loading logo

`EuiLoadingLogo` shows a logo while very large areas load, like fullscreen pages.

<!-- eui-story id="display-euiloadinglogo--documentation" label="EuiLoadingLogo" height="56" controls="logo,size" -->

## Usage

### Logo

Set `logo` to any [`EuiIcon`](/docs/components/icon/) logo, for example `logoObservability` or `logoSecurity`. The default is `logoKibana`. The prop works with any icon type, but keep it to logos.

### Size

Set `size` to `m`, `l` or `xl`. The default is `m`.

### Accessible label

The loader has `role="progressbar"` and a default `aria-label`. Pass your own `aria-label` when the default does not describe what is loading.

## Guidelines

### Where to use it

Use it only in very large panels, like fullscreen pages. For smaller areas, use [loading spinner](/docs/components/loading-spinner/).

### Use loaders sparingly

Prefer showing real [progress](/docs/components/progress/) over an infinite indicator. See [loading spinner](/docs/components/loading-spinner/#guidelines) for more on using several loaders on a page.

## API

<!-- eui-api definitions="EuiLoadingLogo:loading/loading_logo" -->

## Related guidance

- [Loading elastic](/docs/components/loading-elastic/)
- [Loading spinner](/docs/components/loading-spinner/)
- [Progress](/docs/components/progress/)
