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

import { EuiLoadingText } from './loading_text';

describe('EuiLoadingText', () => {
  test('is rendered', () => {
    const { container, getByText } = render(
      <EuiLoadingText {...requiredProps}>2 tools running…</EuiLoadingText>
    );

    const text = getByText('2 tools running…');

    expect(text.tagName).toBe('SPAN');
    expect(text).not.toHaveAttribute('role');
    expect(text).not.toHaveAttribute('style');
    expect(text).toHaveClass('euiLoadingText-isLoading');
    expect(container.firstChild).toMatchSnapshot();
  });

  test('does not sweep when isLoading is false', () => {
    const { getByText } = render(
      <EuiLoadingText isLoading={false}>2 tools ran</EuiLoadingText>
    );

    const text = getByText('2 tools ran');

    expect(text).not.toHaveClass('euiLoadingText-isLoading');
    expect(text).not.toHaveAttribute('style');
  });
});
