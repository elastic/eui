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

import { EuiShimmeringText } from './loading_shimmer_text';

describe('EuiShimmeringText', () => {
  test('is rendered', () => {
    const { container, getByText } = render(
      <EuiShimmeringText {...requiredProps}>2 tools running…</EuiShimmeringText>
    );

    const text = getByText('2 tools running…');

    expect(text.tagName).toBe('SPAN');
    expect(text).not.toHaveAttribute('role');
    expect(text).not.toHaveAttribute('style');
    expect(text).toHaveClass('euiShimmeringText-isLoading');
    expect(container.firstChild).toMatchSnapshot();
  });

  test('does not sweep when isLoading is false', () => {
    const { getByText } = render(
      <EuiShimmeringText isLoading={false}>2 tools ran</EuiShimmeringText>
    );

    const text = getByText('2 tools ran');

    expect(text).not.toHaveClass('euiShimmeringText-isLoading');
    expect(text).not.toHaveAttribute('style');
  });
});
