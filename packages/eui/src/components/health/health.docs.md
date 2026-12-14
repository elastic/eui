---
title: Health
description: 'A colored dot plus text that shows the health of a listed object.'
docs_path: health
---

# Health

`EuiHealth` shows the comparative health of listed objects, such as servers, HTTP response status codes, nodes or indices.

<!-- eui-story id="display-euihealth--documentation" label="EuiHealth" height="49" controls="color,textSize" -->

## Usage

### Color

`color` colors the dot. It takes any named `IconColor`, such as `success`, `neutral`, `warning`, `risk`, `danger` or `text`, or any valid CSS color, such as a hex value. Use `text` for an unknown state. Change the example's `color` control to compare them.

### Text size

Match the text size to your context with `textSize`: `xs`, `s` (default), `m` or `inherit`. It matches the text scales of `EuiText`. `inherit` takes the font size from the parent element, for example when `EuiHealth` is inside an `EuiTitle` heading.

## Guidelines

### When to use

Use `EuiHealth` to compare the health of listed objects. Icons are vague and bulky, and color alone does not work for every user. A colored dot plus text is a recognizable, lightweight combo that works in most situations. Always pair the dot with text that names the state.

## API

<!-- eui-api definitions="EuiHealth:health/health" -->
