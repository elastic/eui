/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/**
 * Returns the width of the layout viewport, excluding any scrollbar or
 * reserved scrollbar gutter.
 *
 * `document.documentElement.clientWidth` alone is not reliable: with
 * `scrollbar-gutter: stable` and no scrollbar currently rendered, Chromium
 * reports a `clientWidth` that includes the reserved gutter, while the root
 * element's layout width (and therefore `body`, the portal's containing block)
 * excludes it. Taking the smaller of the two gives a consistent value whether
 * or not a scrollbar is rendered.
 */
export const getViewportWidth = (): number => {
  const root = document.documentElement;
  const clientWidth = root.clientWidth;
  const layoutWidth = root.getBoundingClientRect().width;

  // Either value may be 0 in non-layout environments (e.g. jsdom)
  const width =
    clientWidth && layoutWidth
      ? Math.min(clientWidth, layoutWidth)
      : clientWidth || layoutWidth;

  return width || window.innerWidth;
};
