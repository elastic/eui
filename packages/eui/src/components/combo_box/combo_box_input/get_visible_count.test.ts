/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { getVisibleCount } from './get_visible_count';

describe('getVisibleCount', () => {
  // The last visible pill needs: available - previous pills - badge (if pills
  // are hidden) - gaps (8 per pill and badge) - input
  const base = { gap: 8, badgeWidth: 40, inputWidth: 12, pillMinWidth: 64 };

  it('shows every pill when they all fit', () => {
    expect(
      getVisibleCount({ ...base, widths: [100, 100], available: 300 }).count
    ).toBe(2);
  });

  it('truncates the last pill when it only partly fits', () => {
    // 250 - 100 - 16 (gaps) - 12 (input) = 122 left for a 200px pill
    expect(
      getVisibleCount({ ...base, widths: [100, 200], available: 250 }).count
    ).toBe(2);
  });

  it('shows all pills with a truncated last one, without a badge, if it keeps the minimum width', () => {
    // 300 - 200 - 24 - 12 = 64 left for the third pill
    expect(
      getVisibleCount({ ...base, widths: [100, 100, 100], available: 300 })
        .count
    ).toBe(3);
  });

  it('folds pills into the badge once the last one would drop below the minimum width', () => {
    // 3 pills: 299 - 200 - 24 - 12 = 63 < 64. 2 pills + badge: 299 - 100 - 40 - 24 - 12 = 123
    expect(
      getVisibleCount({ ...base, widths: [100, 100, 100], available: 299 })
        .count
    ).toBe(2);
  });

  it('hides more pills when there is less room', () => {
    // 2 pills + badge: 200 - 100 - 40 - 24 - 12 = 24 < 64. 1 pill + badge: 132
    expect(
      getVisibleCount({ ...base, widths: [100, 100, 100], available: 200 })
        .count
    ).toBe(1);
  });

  it('truncates a lone pill that is too wide', () => {
    expect(
      getVisibleCount({ ...base, widths: [500], available: 200 }).count
    ).toBe(1);
  });

  it('shows no pill when not even a truncated one fits next to the badge', () => {
    // 1 pill + badge: 100 - 40 - 16 - 12 = 32 < 64
    expect(
      getVisibleCount({ ...base, widths: [500, 500], available: 100 }).count
    ).toBe(0);
  });

  it('returns 0 without pills', () => {
    expect(getVisibleCount({ ...base, widths: [], available: 500 }).count).toBe(
      0
    );
  });

  describe('reservedSpace', () => {
    it('is the space taken by everything but the last visible pill', () => {
      // 2 pills, no badge: 100 (first pill) + 16 (gaps) + 12 (input)
      expect(
        getVisibleCount({ ...base, widths: [100, 200], available: 250 })
          .reservedSpace
      ).toBe(128);
    });

    it('includes the badge when pills are hidden', () => {
      // 2 of 3 pills: 100 + 40 (badge) + 24 (gaps) + 12 (input)
      expect(
        getVisibleCount({ ...base, widths: [100, 100, 100], available: 299 })
          .reservedSpace
      ).toBe(176);
    });

    it('is the badge and its gap when no pill is shown', () => {
      // Only the input can use the rest of the row
      expect(
        getVisibleCount({ ...base, widths: [500, 500], available: 100 })
          .reservedSpace
      ).toBe(48);
    });

    it('is undefined without pills', () => {
      expect(
        getVisibleCount({ ...base, widths: [], available: 500 }).reservedSpace
      ).toBeUndefined();
    });
  });

  describe('currentCount', () => {
    // 2 pills need 150 + 16 (gaps) + 12 (input) + 41.81 (the last pill) = 219.81
    const args = { ...base, widths: [150, 41.81] };

    it('keeps the current count when the row is a little too narrow', () => {
      expect(
        getVisibleCount({ ...args, available: 217.5, currentCount: 2 }).count
      ).toBe(2);
      expect(getVisibleCount({ ...args, available: 217.5 }).count).toBe(1);
    });

    it('gives up the current count when the row is too narrow by more than the band', () => {
      expect(
        getVisibleCount({ ...args, available: 215, currentCount: 2 }).count
      ).toBe(1);
    });

    it('shows one more pill only when it fits exactly', () => {
      expect(
        getVisibleCount({ ...args, available: 218, currentCount: 1 }).count
      ).toBe(1);
      expect(
        getVisibleCount({ ...args, available: 219.81, currentCount: 1 }).count
      ).toBe(2);
    });
  });
});
