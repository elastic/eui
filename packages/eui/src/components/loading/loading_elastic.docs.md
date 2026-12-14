---
title: Loading elastic
description: 'The Elastic logo loader for full page or product loading screens.'
docs_path: loading-elastic
---

# Loading elastic

`EuiLoadingElastic` is for full page or Elastic product loading screens.

<!-- eui-story id="display-euiloadingelastic--documentation" label="EuiLoadingElastic" height="60" controls="size" -->

## Usage

### Size

Set `size` to `m`, `l`, `xl` or `xxl`. The default is `m`.

### Accessible label

The loader has `role="progressbar"` and a default `aria-label`. Pass your own `aria-label` when the default does not describe what is loading.

## Guidelines

### Where to use it

Use it for full page or Elastic product loading screens. When the entire page loads at once, use one larger indicator. For a smaller area, use [loading spinner](/docs/components/loading-spinner/).

### Use loaders sparingly

Prefer showing real [progress](/docs/components/progress/) over an infinite indicator. See [loading spinner](/docs/components/loading-spinner/#guidelines) for more on using several loaders on a page.

## API

<!-- eui-api definitions="EuiLoadingElastic:loading/loading_elastic" -->

## Related guidance

- [Loading logo](/docs/components/loading-logo/)
- [Loading spinner](/docs/components/loading-spinner/)
- [Progress](/docs/components/progress/)
