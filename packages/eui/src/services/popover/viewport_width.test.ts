/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { getViewportWidth } from './viewport_width';

describe('getViewportWidth', () => {
  const root = document.documentElement;
  const originalInnerWidth = window.innerWidth;

  const mockRoot = ({
    clientWidth,
    layoutWidth,
    innerWidth = 1512,
  }: {
    clientWidth: number;
    layoutWidth: number;
    innerWidth?: number;
  }) => {
    jest.spyOn(root, 'clientWidth', 'get').mockReturnValue(clientWidth);
    jest
      .spyOn(root, 'getBoundingClientRect')
      .mockReturnValue({ width: layoutWidth } as DOMRect);
    // jsdom defines innerWidth as a plain value, not a getter
    window.innerWidth = innerWidth;
  };

  afterEach(() => {
    jest.restoreAllMocks();
    window.innerWidth = originalInnerWidth;
  });

  it('excludes a reserved scrollbar gutter when no scrollbar is rendered', () => {
    // `scrollbar-gutter: stable` with no scrollbar: Chromium's clientWidth
    // includes the gutter but the root's layout width does not
    mockRoot({ clientWidth: 1512, layoutWidth: 1497 });
    expect(getViewportWidth()).toEqual(1497);
  });

  it('excludes a rendered scrollbar', () => {
    mockRoot({ clientWidth: 1497, layoutWidth: 1497 });
    expect(getViewportWidth()).toEqual(1497);
  });

  it('uses clientWidth when the root is wider than the viewport', () => {
    // e.g. content wider than the viewport stretches the root element
    mockRoot({ clientWidth: 1497, layoutWidth: 2000 });
    expect(getViewportWidth()).toEqual(1497);
  });

  it('uses whichever value is available when the other is 0', () => {
    mockRoot({ clientWidth: 0, layoutWidth: 1497 });
    expect(getViewportWidth()).toEqual(1497);

    mockRoot({ clientWidth: 1497, layoutWidth: 0 });
    expect(getViewportWidth()).toEqual(1497);
  });

  it('falls back to window.innerWidth when neither is available', () => {
    mockRoot({ clientWidth: 0, layoutWidth: 0, innerWidth: 1024 });
    expect(getViewportWidth()).toEqual(1024);
  });
});
