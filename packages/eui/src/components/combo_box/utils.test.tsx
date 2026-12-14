/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { render } from '../../test/rtl';

import { EuiComboBoxOptionAppendPrepend, onFontsLoaded } from './utils';

describe('EuiComboBoxOptionAppendPrepend', () => {
  it('renders the option append/prepend content if they exist', () => {
    expect(
      render(
        <EuiComboBoxOptionAppendPrepend
          option={{ label: '', prepend: 'Hello' }}
          classNamePrefix="testA"
        >
          Hello world
        </EuiComboBoxOptionAppendPrepend>
      ).container
    ).toMatchInlineSnapshot(`
      <div>
        <span
          class="testA__prepend emotion-EuiComboBoxOptionAppendPrepend"
        >
          Hello
        </span>
        Hello world
      </div>
    `);

    expect(
      render(
        <EuiComboBoxOptionAppendPrepend
          option={{ label: '', append: 'world' }}
          classNamePrefix="testB"
        >
          Hello world
        </EuiComboBoxOptionAppendPrepend>
      ).container
    ).toMatchInlineSnapshot(`
      <div>
        Hello world
        <span
          class="testB__append emotion-EuiComboBoxOptionAppendPrepend"
        >
          world
        </span>
      </div>
    `);

    expect(
      render(
        <EuiComboBoxOptionAppendPrepend
          option={{ label: '', prepend: 'Hello', append: 'world' }}
          classNamePrefix="testC"
        >
          Hello world
        </EuiComboBoxOptionAppendPrepend>
      ).container
    ).toMatchInlineSnapshot(`
      <div>
        <span
          class="testC__prepend emotion-EuiComboBoxOptionAppendPrepend"
        >
          Hello
        </span>
        Hello world
        <span
          class="testC__append emotion-EuiComboBoxOptionAppendPrepend"
        >
          world
        </span>
      </div>
    `);
  });

  it('only renders children if no option exists', () => {
    const { container } = render(
      <EuiComboBoxOptionAppendPrepend>
        Hello world
      </EuiComboBoxOptionAppendPrepend>
    );

    expect(container).toMatchInlineSnapshot(`
      <div>
        Hello world
      </div>
    `);
  });
});

describe('onFontsLoaded', () => {
  const originalFonts = Object.getOwnPropertyDescriptor(document, 'fonts');
  const mockFonts = (fonts?: EventTarget) =>
    Object.defineProperty(document, 'fonts', {
      value: fonts,
      configurable: true,
    });

  afterEach(() => {
    if (originalFonts) Object.defineProperty(document, 'fonts', originalFonts);
    else delete (document as { fonts?: unknown }).fonts;
  });

  it('calls the callback when fonts finish loading', () => {
    const fonts = new EventTarget();
    mockFonts(fonts);
    const callback = jest.fn();

    onFontsLoaded(callback);
    expect(callback).not.toHaveBeenCalled();

    fonts.dispatchEvent(new Event('loadingdone'));
    fonts.dispatchEvent(new Event('loadingdone'));
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it('stops listening on cleanup', () => {
    const fonts = new EventTarget();
    mockFonts(fonts);
    const callback = jest.fn();

    const { cleanup } = onFontsLoaded(callback);
    cleanup();

    fonts.dispatchEvent(new Event('loadingdone'));
    expect(callback).not.toHaveBeenCalled();
  });

  it('does nothing without a FontFaceSet', () => {
    mockFonts(undefined);
    const callback = jest.fn();

    expect(() => onFontsLoaded(callback).cleanup()).not.toThrow();
    expect(callback).not.toHaveBeenCalled();
  });
});
