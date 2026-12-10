/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import { act } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';

import {
  flushCrossRoot,
  sessionMainIds,
} from '../../test/internal/flyout_manager';
import { render } from '../../test/rtl';
import { EuiPortal } from '../portal';
import { EuiFlyout } from './flyout';
import { EuiFlyoutManager } from './manager';
import {
  getFlyoutManagerStore,
  _resetFlyoutManagerStore,
} from './manager/store';

const HISTORY_KEY = Symbol('title-change-test');

describe('changing the title of an open managed flyout', () => {
  const onOuterClose = jest.fn();
  const onNestedClose = jest.fn();

  beforeEach(() => {
    _resetFlyoutManagerStore();
    onOuterClose.mockClear();
    onNestedClose.mockClear();
  });

  afterEach(() => _resetFlyoutManagerStore());

  const NestedFlyoutOwner = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <button data-test-subj="openNested" onClick={() => setIsOpen(true)}>
          Open nested
        </button>
        {isOpen && (
          <EuiPortal>
            <EuiFlyout
              id="nested"
              type="push"
              pushMinBreakpoint="xs"
              session="start"
              historyKey={HISTORY_KEY}
              onClose={onNestedClose}
              aria-label="Nested flyout"
              data-test-subj="nested"
            />
          </EuiPortal>
        )}
      </>
    );
  };

  const Harness = () => {
    const [title, setTitle] = useState('Loading');
    return (
      <EuiFlyoutManager>
        <button data-test-subj="rename" onClick={() => setTitle('Loaded')}>
          Rename
        </button>
        <EuiFlyout
          id="outer"
          type="push"
          pushMinBreakpoint="xs"
          session="start"
          historyKey={HISTORY_KEY}
          onClose={onOuterClose}
          flyoutMenuProps={{ title }}
          data-test-subj="outer"
        >
          <NestedFlyoutOwner />
        </EuiFlyout>
      </EuiFlyoutManager>
    );
  };

  it('keeps a backgrounded flyout in place in its history group', async () => {
    const { getByTestSubject, queryByTestSubject } = render(<Harness />);
    await flushCrossRoot();
    await act(() => userEvent.click(getByTestSubject('openNested')));
    await flushCrossRoot();
    expect(sessionMainIds()).toEqual(['outer', 'nested']);

    await act(() => userEvent.click(getByTestSubject('rename')));
    await flushCrossRoot();

    expect(sessionMainIds()).toEqual(['outer', 'nested']);
    expect(getFlyoutManagerStore().getState().sessions[0].title).toBe('Loaded');
    expect(queryByTestSubject('nested')).toBeInTheDocument();
    expect(onOuterClose).not.toHaveBeenCalled();
    expect(onNestedClose).not.toHaveBeenCalled();
  });

  it('does not call onActive again for the flyout whose title changed', async () => {
    const onActive = jest.fn();
    const TitleOnlyHarness = () => {
      const [title, setTitle] = useState('Loading');
      return (
        <EuiFlyoutManager>
          <button data-test-subj="rename" onClick={() => setTitle('Loaded')}>
            Rename
          </button>
          <EuiFlyout
            id="solo"
            type="push"
            pushMinBreakpoint="xs"
            session="start"
            onClose={() => {}}
            onActive={onActive}
            flyoutMenuProps={{ title }}
          />
        </EuiFlyoutManager>
      );
    };

    const { getByTestSubject } = render(<TitleOnlyHarness />);
    await flushCrossRoot();
    expect(onActive).toHaveBeenCalledTimes(1);

    await act(() => userEvent.click(getByTestSubject('rename')));
    await flushCrossRoot();

    expect(getFlyoutManagerStore().getState().sessions[0].title).toBe('Loaded');
    expect(onActive).toHaveBeenCalledTimes(1);
  });
});
