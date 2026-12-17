/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { useEuiTheme } from '../../services';
import { renderHook } from '../../test/rtl/render_hook';

import { TITLE_SIZES } from './title';
import { euiTitle } from './title.styles';

describe('euiTitle mixin', () => {
  describe('returns a static object of title font properties for each title size', () => {
    TITLE_SIZES.forEach((size) => {
      it(size, () => {
        expect(
          renderHook(() => euiTitle(useEuiTheme(), size)).result.current
        ).toMatchSnapshot();
      });
    });
  });

  describe('font weight', () => {
    const getWeight = (
      size: (typeof TITLE_SIZES)[number],
      titleWeight: 'semiBold' | 'bold' | 'extraBold',
      removeKey?: 'extraBold'
    ) =>
      renderHook(() => {
        const theme = useEuiTheme();
        const weight = { ...theme.euiTheme.font.weight };
        if (removeKey) delete (weight as any)[removeKey];
        return euiTitle(
          {
            ...theme,
            euiTheme: {
              ...theme.euiTheme,
              font: {
                ...theme.euiTheme.font,
                weight,
                title: { ...theme.euiTheme.font.title, weight: titleWeight },
              },
            },
          },
          size
        ).fontWeight;
      }).result.current;

    it('uses the next heavier weight for the larger sizes', () => {
      expect(getWeight('m', 'semiBold')).toBe(600); // bold
      expect(getWeight('m', 'bold')).toBe(700); // extraBold
    });

    it('uses the base weight for the smaller sizes', () => {
      expect(getWeight('xs', 'bold')).toBe(600);
    });

    it('uses the base weight if it is the heaviest weight', () => {
      expect(getWeight('m', 'extraBold')).toBe(700);
    });

    it('uses the base weight if the next weight is not defined by the theme', () => {
      expect(getWeight('m', 'bold', 'extraBold')).toBe(600);
    });
  });
});
