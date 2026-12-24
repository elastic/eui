/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act, fireEvent } from '@testing-library/react';
import { render } from '../../../test/rtl';

import { Browser } from '../../../services/browser';
import { EuiFieldSearch, EuiFieldSearchRef } from './field_search';

jest.mock('../../../services/browser', () => ({
  Browser: { isEventSupported: jest.fn(() => false) },
}));

const isEventSupported = Browser.isEventSupported as jest.Mock;

const getInput = (container: HTMLElement) =>
  container.querySelector('input') as HTMLInputElement;

const typeValue = (input: HTMLInputElement, value: string, key = 'a') => {
  fireEvent.input(input, { target: { value } });
  fireEvent.keyUp(input, { key });
};

describe('EuiFieldSearch behavior', () => {
  beforeEach(() => {
    isEventSupported.mockReturnValue(false);
  });

  describe('incremental', () => {
    it('calls onSearch once per typed value', () => {
      const onSearch = jest.fn();
      const { container } = render(
        <EuiFieldSearch incremental onSearch={onSearch} />
      );
      const input = getInput(container);

      typeValue(input, 'a');
      typeValue(input, 'ab', 'b');

      expect(onSearch).toHaveBeenCalledTimes(2);
      expect(onSearch).toHaveBeenNthCalledWith(1, 'a');
      expect(onSearch).toHaveBeenNthCalledWith(2, 'ab');
    });

    it('does not call onSearch while typing when incremental is off', () => {
      const onSearch = jest.fn();
      const { container } = render(<EuiFieldSearch onSearch={onSearch} />);

      typeValue(getInput(container), 'a');

      expect(onSearch).not.toHaveBeenCalled();
    });
  });

  it('calls onSearch on Enter when the native search event is not supported', () => {
    const onSearch = jest.fn();
    const { container } = render(<EuiFieldSearch onSearch={onSearch} />);

    typeValue(getInput(container), 'elastic', 'Enter');

    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith('elastic');
  });

  it('skips onSearch when onKeyUp prevents default', () => {
    const onSearch = jest.fn();
    const { container } = render(
      <EuiFieldSearch
        incremental
        onSearch={onSearch}
        onKeyUp={(event) => event.preventDefault()}
      />
    );

    typeValue(getInput(container), 'a');

    expect(onSearch).not.toHaveBeenCalled();
  });

  describe('native search event', () => {
    it('calls the latest onSearch when the search event fires', () => {
      isEventSupported.mockReturnValue(true);
      const firstOnSearch = jest.fn();
      const latestOnSearch = jest.fn();
      const { container, rerender } = render(
        <EuiFieldSearch onSearch={firstOnSearch} />
      );
      rerender(<EuiFieldSearch onSearch={latestOnSearch} />);

      const input = getInput(container);
      fireEvent.input(input, { target: { value: 'kibana' } });
      fireEvent(input, new Event('search'));

      expect(firstOnSearch).not.toHaveBeenCalled();
      expect(latestOnSearch).toHaveBeenCalledWith('kibana');
    });

    it('does not call onSearch on Enter when the search event is supported', () => {
      isEventSupported.mockReturnValue(true);
      const onSearch = jest.fn();
      const { container } = render(<EuiFieldSearch onSearch={onSearch} />);

      typeValue(getInput(container), 'elastic', 'Enter');

      expect(onSearch).not.toHaveBeenCalled();
    });
  });

  describe('clear button', () => {
    it('empties the field, refocuses it and searches for an empty value', () => {
      const onSearch = jest.fn();
      const onChange = jest.fn();
      const { container, getByTestSubject } = render(
        <EuiFieldSearch
          incremental
          onSearch={onSearch}
          onChange={onChange}
          defaultValue="Hello"
        />
      );
      const input = getInput(container);

      fireEvent.click(getByTestSubject('clearSearchButton'));

      expect(input.value).toEqual('');
      expect(input).toHaveFocus();
      expect(onChange).toHaveBeenCalled();
      expect(onSearch).toHaveBeenLastCalledWith('');
      expect(
        container.querySelector('[data-test-subj="clearSearchButton"]')
      ).toBeNull();
    });

    it('calls onSearch once with an empty value when incremental is off', () => {
      const onSearch = jest.fn();
      const { getByTestSubject } = render(
        <EuiFieldSearch onSearch={onSearch} defaultValue="Hello" />
      );

      fireEvent.click(getByTestSubject('clearSearchButton'));

      expect(onSearch).toHaveBeenCalledTimes(1);
      expect(onSearch).toHaveBeenCalledWith('');
    });

    it('is hidden when the field is empty, disabled or read-only', () => {
      const clearButton = (container: HTMLElement) =>
        container.querySelector('[data-test-subj="clearSearchButton"]');

      expect(clearButton(render(<EuiFieldSearch />).container)).toBeNull();
      expect(
        clearButton(
          render(<EuiFieldSearch defaultValue="Hello" disabled />).container
        )
      ).toBeNull();
      expect(
        clearButton(
          render(<EuiFieldSearch defaultValue="Hello" readOnly />).container
        )
      ).toBeNull();
      expect(
        clearButton(render(<EuiFieldSearch defaultValue="Hello" />).container)
      ).not.toBeNull();
    });
  });

  it('keeps value and defaultValue on the input', () => {
    const uncontrolled = render(<EuiFieldSearch defaultValue="default" />);
    expect(getInput(uncontrolled.container).value).toEqual('default');

    const controlled = render(
      <EuiFieldSearch value="controlled" onChange={() => {}} />
    );
    expect(getInput(controlled.container).value).toEqual('controlled');
  });

  it('passes the input element to inputRef', () => {
    const inputRef = jest.fn();
    const { container } = render(<EuiFieldSearch inputRef={inputRef} />);

    expect(inputRef).toHaveBeenCalledWith(getInput(container));
  });

  it('exposes inputElement and onClear on its ref', () => {
    const onSearch = jest.fn();
    const ref = React.createRef<EuiFieldSearchRef>();
    const { container } = render(
      <EuiFieldSearch ref={ref} onSearch={onSearch} defaultValue="Hello" />
    );
    const input = getInput(container);

    expect(ref.current?.inputElement).toBe(input);

    act(() => ref.current?.onClear());

    expect(input.value).toEqual('');
    expect(onSearch).toHaveBeenCalledWith('');
  });

  it('removes its native listeners on unmount', () => {
    isEventSupported.mockReturnValue(true);
    const removeSpy = jest.spyOn(
      HTMLInputElement.prototype,
      'removeEventListener'
    );
    const { unmount } = render(<EuiFieldSearch onSearch={() => {}} />);

    unmount();

    const removed = removeSpy.mock.calls.map(([type]) => type);
    expect(removed).toEqual(expect.arrayContaining(['search', 'change']));
    removeSpy.mockRestore();
  });
});
