/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { requiredProps } from '../../test/required_props';
import { render } from '../../test/rtl';

import {
  EuiLoadingSpinner,
  EuiLoadingSpinnerProps,
  SIZES,
} from './loading_spinner';
import {
  ARC_COLOR_PROPERTY,
  TRACK_COLOR_PROPERTY,
} from './loading_spinner.styles';

describe('EuiLoadingSpinner', () => {
  test('is rendered', () => {
    const { container } = render(<EuiLoadingSpinner {...requiredProps} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  describe('size', () => {
    SIZES.forEach((size) => {
      test(`${size} is rendered`, () => {
        const { container } = render(<EuiLoadingSpinner size={size} />);

        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  test('custom colors', () => {
    const { container } = render(
      <>
        <EuiLoadingSpinner color={{ border: 'white' }} />
        <EuiLoadingSpinner color={{ highlight: 'black' }} />
        <EuiLoadingSpinner
          color={{ border: 'white', highlight: 'black' }}
          style={{ color: 'red' }} // Should merge together
        />
      </>
    );

    expect(container).toMatchSnapshot();
  });

  describe('color', () => {
    const getStyle = (color: EuiLoadingSpinnerProps['color']) => {
      const { container } = render(<EuiLoadingSpinner color={color} />);
      return (container.firstChild as HTMLElement).style;
    };

    test('sets the arc and the track independently', () => {
      const style = getStyle({ border: 'white', highlight: 'black' });

      expect(style.getPropertyValue(TRACK_COLOR_PROPERTY)).toBe('white');
      expect(style.getPropertyValue(ARC_COLOR_PROPERTY)).toBe('black');
    });

    test('sets only the key that is passed', () => {
      const style = getStyle({ highlight: 'black' });

      expect(style.getPropertyValue(ARC_COLOR_PROPERTY)).toBe('black');
      expect(style.getPropertyValue(TRACK_COLOR_PROPERTY)).toBe('');
    });

    test('passes `currentColor` as the track color on to the track', () => {
      const style = getStyle({ border: 'currentColor', highlight: 'black' });

      expect(style.getPropertyValue(TRACK_COLOR_PROPERTY)).toBe('currentColor');
    });
  });
});
