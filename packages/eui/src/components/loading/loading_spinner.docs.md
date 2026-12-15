---
title: Loading spinner
description: 'A simple spinner for most loading contexts.'
docs_path: loading-spinner
---

# Loading spinner

`EuiLoadingSpinner` is a simple spinner for most loading contexts.

<!-- eui-story id="display-euiloadingspinner--playground" label="EuiLoadingSpinner" height="47" controls="size" -->

## Types

`EuiLoadingSpinner` is the default loader for most loading contexts. Other loaders fit specific cases:

- [Loading elastic](/docs/components/loading-elastic/) for full page or Elastic product loading screens.
- [Loading logo](/docs/components/loading-logo/) for very large panels, like fullscreen pages. It accepts any Elastic logo.
- [Loading chart](/docs/components/loading-chart/) to show that a visualization is loading.
- [Loading dots](/docs/components/loading-dots/) for agent activity. It settles on the Elastic logo or your own content.

## Usage

### Size

Set `size` from `s` to `xxl`. The default is `m`.

### Color

Set `color` with `border` and `highlight` keys. Each takes any CSS color.

<!-- eui-story id="display-euiloadingspinner--custom-color" label="EuiLoadingSpinner color" height="47" -->

### Accessible label

The spinner has `role="progressbar"` and a default `aria-label`. Pass your own `aria-label` when the default does not describe what is loading.

## Guidelines

### Use loaders sparingly

Use loading indicators sparingly. Prefer showing real [progress](/docs/components/progress/) over an infinite spinner.

### Multiple loaders on a page

Several loaders on one page are fine if each section is progressively loaded. If the whole page loads at once, use a single, larger loading indicator.

## API

<!-- eui-api definitions="EuiLoadingSpinner:loading/loading_spinner" -->

## Related guidance

- [Loading chart](/docs/components/loading-chart/)
- [Loading dots](/docs/components/loading-dots/)
- [Loading elastic](/docs/components/loading-elastic/)
- [Loading logo](/docs/components/loading-logo/)
- [Progress](/docs/components/progress/)
