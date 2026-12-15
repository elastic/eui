/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/* TODO: move to a shared module package */

/**
 * Calculates the `px` value based on a scale multiplier
 * Curried: pass the scale first, then the theme or base value.
 * @param scale - The font scale multiplier
 * @returns A function that takes the theme base value, or an `EuiTheme`, and returns the rem unit aligned to the baseline
 */

export const sizeToPixel =
  (scale: number = 1) =>
  (themeOrBase: number | { base: number; [key: string]: any }) => {
    const base =
      typeof themeOrBase === 'object' ? themeOrBase.base : themeOrBase;
    return `${base * scale}px`;
  };
