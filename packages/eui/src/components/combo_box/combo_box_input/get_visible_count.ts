/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

export interface GetVisibleCountArgs {
  /** Natural (unshrunk) width of every pill, in selection order */
  widths: number[];
  /** Width available for pills, the "+N" badge and the input */
  available: number;
  /** Gap between the items of the row */
  gap: number;
  /** Width of the "+N" badge, reserved when some pills are hidden */
  badgeWidth: number;
  /** Width reserved for the search input */
  inputWidth: number;
  /** The narrowest the last visible pill may be truncated to */
  pillMinWidth: number;
  /** Number of pills that are shown now. It keeps its band of tolerance. */
  currentCount?: number;
}

/**
 * How much too narrow the row may be before the current count is given up.
 * The measured widths and the laid out row differ by sub-pixel amounts, and a
 * row that is sized to its content is exactly as wide as the pills it shows.
 * Without this band, noise of a pixel makes a pill hide, which widens the row,
 * which makes the pill show again, over and over. Showing one more pill still
 * needs the room it takes, so the count only changes when the room really does.
 */
export const KEEP_COUNT_TOLERANCE = 3;

export interface VisibleCountResult {
  /** Number of pills to show */
  count: number;
  /**
   * Space of the row that is taken by everything except the last item: the
   * pills before the last visible pill, the badge, the gaps and the input. The
   * last visible pill (or the input, when no pill is shown) can be as wide as
   * the row minus this, so the row never overflows (which would wrap the input
   * out of view). `undefined` when there are no pills.
   */
  reservedSpace?: number;
}

/**
 * Works out how many pills to show in a single row (`selectionDisplay="collapse"`).
 * All but the last visible pill are shown in full. The last one may be
 * truncated to use the remaining space, as long as it stays at least
 * `pillMinWidth` wide (or fits in full). The rest are hidden behind "+N".
 */
export const getVisibleCount = ({
  widths,
  available,
  gap,
  badgeWidth,
  inputWidth,
  pillMinWidth,
  currentCount,
}: GetVisibleCountArgs): VisibleCountResult => {
  const total = widths.length;

  const prefixWidths = [0];
  widths.forEach((width) => {
    prefixWidths.push(prefixWidths[prefixWidths.length - 1] + width);
  });

  for (let count = total; count >= 1; count--) {
    const hasHiddenOptions = count < total;
    // Every pill and the badge are followed by a gap
    const gaps = gap * (count + Number(hasHiddenOptions));
    const reservedSpace =
      prefixWidths[count - 1] +
      (hasHiddenOptions ? badgeWidth : 0) +
      gaps +
      inputWidth;
    const spaceForLastPill = available - reservedSpace;
    // Showing fewer or the same number of pills than now keeps its band
    const tolerance =
      currentCount != null && count <= currentCount ? KEEP_COUNT_TOLERANCE : 0;

    if (
      spaceForLastPill + tolerance >=
      Math.min(widths[count - 1], pillMinWidth)
    ) {
      return { count, reservedSpace };
    }
  }

  // No pill fits: the row holds the badge and the input (if there are pills)
  return { count: 0, ...(total > 0 && { reservedSpace: badgeWidth + gap }) };
};
