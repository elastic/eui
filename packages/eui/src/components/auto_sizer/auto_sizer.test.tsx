/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { createRef } from 'react';
import AutoSizer from 'react-virtualized-auto-sizer';
import { render } from '../../test/rtl';

// Imported from the file directly: `scripts/jest/setup/mocks.js` mocks the
// `auto_sizer` index with `auto_sizer.testenv.tsx`
import { EuiAutoSizer } from './auto_sizer';

describe('EuiAutoSizer', () => {
  beforeEach(() => {
    // jsdom has no layout, so parent sizes are always 0
    jest
      .spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
      .mockReturnValue(200);
    jest
      .spyOn(HTMLElement.prototype, 'offsetWidth', 'get')
      .mockReturnValue(300);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders children with the parent size and calls onResize', () => {
    const onResize = jest.fn();
    const { getByTestSubject } = render(
      <EuiAutoSizer
        data-test-subj="autoSizer"
        className="custom"
        tagName="section"
        onResize={onResize}
      >
        {({ height, width }) => (
          <span data-test-subj="size">{`${height}x${width}`}</span>
        )}
      </EuiAutoSizer>
    );

    const wrapper = getByTestSubject('autoSizer');
    expect(wrapper.tagName).toEqual('SECTION');
    expect(wrapper).toHaveClass('custom');
    expect(getByTestSubject('size')).toHaveTextContent('200x300');
    expect(onResize).toHaveBeenCalledWith(
      expect.objectContaining({ height: 200, width: 300 })
    );
  });

  it('measures only the width when disableHeight is set', () => {
    const { getByTestSubject } = render(
      <EuiAutoSizer disableHeight>
        {(size) => <span data-test-subj="size">{JSON.stringify(size)}</span>}
      </EuiAutoSizer>
    );

    expect(JSON.parse(getByTestSubject('size').textContent!)).toEqual({
      width: 300,
      scaledWidth: 0,
    });
  });

  it('passes the AutoSizer instance to the ref', () => {
    const ref = createRef<EuiAutoSizer>();
    render(<EuiAutoSizer ref={ref}>{() => null}</EuiAutoSizer>);

    expect(ref.current).toBeInstanceOf(AutoSizer);
  });
});
