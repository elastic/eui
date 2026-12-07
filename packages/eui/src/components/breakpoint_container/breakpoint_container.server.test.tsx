/**
 * @jest-environment node
 */
/* eslint-disable local/require-license-header */
/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import createCache from '@emotion/cache';
import { renderToString } from 'react-dom/server';

import { EuiProvider } from '../provider';
import { EuiBreakpointContainer } from './breakpoint_container';
import { EuiBreakpointScope } from './breakpoint_scope';

describe('EuiBreakpointContainer and EuiBreakpointScope SSR', () => {
  it('renders children synchronously and registers the body fallback in the Emotion cache', () => {
    const ssrCache = createCache({ key: 'ssr' });
    const html = renderToString(
      <EuiProvider cache={ssrCache}>
        <EuiBreakpointContainer component="main">
          <EuiBreakpointScope element={null}>
            <span>server content</span>
          </EuiBreakpointScope>
        </EuiBreakpointContainer>
      </EuiProvider>
    );

    expect(html).toContain('<main');
    expect(html).toContain('data-eui-breakpoint-container=""');
    expect(html).toContain('<span>server content</span>');
    expect(Object.values(ssrCache.inserted).join('\n')).toContain(
      'body{container:euiBreakpointContainer/inline-size;}'
    );
  });
});
