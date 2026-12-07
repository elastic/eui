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

import { render, within } from '../../test/rtl';
import { EuiPortal } from '../portal';
import { EuiFlyout } from './flyout';
import { EuiFlyoutManager } from './manager';
import {
  _resetFlyoutManagerStore,
  getFlyoutManagerStore,
} from './manager/store';

const HISTORY_KEY = Symbol('history-group-close-test');

const flushCrossRoot = async () => {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
};

const interact = (action: () => Promise<void>) => act(action);

const sessionMainIds = () =>
  getFlyoutManagerStore()
    .getState()
    .sessions.map((session) => session.mainFlyoutId);

type NestedProps = Partial<React.ComponentProps<typeof EuiFlyout>>;

describe('closing a main flyout that shares a history group', () => {
  const onOuterClose = jest.fn();

  beforeEach(() => {
    _resetFlyoutManagerStore();
    onOuterClose.mockClear();
  });

  afterEach(() => _resetFlyoutManagerStore());

  // The nested flyout is a main flyout (`session="start"`) in the same history
  // group as the outer flyout. Its open state lives in the outer flyout's
  // content, like any flyout a consumer opens from state. A push main flyout
  // inside another flyout needs `EuiPortal` to be positioned against the window.
  const NestedFlyoutOwner = ({ nestedProps }: { nestedProps: NestedProps }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <button data-test-subj="openNested" onClick={() => setIsOpen(true)}>
          Open nested
        </button>
        <button data-test-subj="unmountNested" onClick={() => setIsOpen(false)}>
          Unmount nested
        </button>
        {isOpen && (
          <EuiPortal>
            <EuiFlyout
              id="nested"
              type="push"
              pushMinBreakpoint="xs"
              session="start"
              historyKey={HISTORY_KEY}
              onClose={() => setIsOpen(false)}
              aria-label="Nested flyout"
              data-test-subj="nested"
              {...nestedProps}
            />
          </EuiPortal>
        )}
      </>
    );
  };

  const renderWithNestedOpen = async (nestedProps: NestedProps = {}) => {
    const result = render(
      <EuiFlyoutManager>
        <EuiFlyout
          id="outer"
          type="push"
          pushMinBreakpoint="xs"
          session="start"
          historyKey={HISTORY_KEY}
          onClose={onOuterClose}
          aria-label="Outer flyout"
          data-test-subj="outer"
        >
          <NestedFlyoutOwner nestedProps={nestedProps} />
        </EuiFlyout>
      </EuiFlyoutManager>
    );
    await flushCrossRoot();

    await interact(() =>
      userEvent.click(result.getByTestSubject('openNested'))
    );
    await flushCrossRoot();
    expect(sessionMainIds()).toEqual(['outer', 'nested']);
    return result;
  };

  it('closes the whole history group when the user clicks the X button', async () => {
    const { getByTestSubject, queryByTestSubject } =
      await renderWithNestedOpen();

    await interact(() =>
      userEvent.click(
        within(getByTestSubject('nested')).getByTestSubject(
          'euiFlyoutCloseButton'
        )
      )
    );
    await flushCrossRoot();

    expect(sessionMainIds()).toEqual([]);
    expect(queryByTestSubject('nested')).not.toBeInTheDocument();
    expect(onOuterClose).toHaveBeenCalledWith(expect.anything(), {
      reason: 'navigation-cascade',
    });
  });

  // Only the X button closes the group. Every other way a nested main flyout
  // goes away leaves the flyouts underneath it open.
  it.each([
    {
      name: 'the user presses Esc on an overlay',
      nestedProps: { type: 'overlay' },
      act: () => userEvent.keyboard('{Escape}'),
    },
    {
      name: 'the user clicks outside an overlay with outsideClickCloses',
      nestedProps: {
        type: 'overlay',
        ownFocus: false,
        outsideClickCloses: true,
      },
      act: () => userEvent.click(document.body),
    },
    {
      name: 'the consumer unmounts it',
      nestedProps: {},
      act: () =>
        userEvent.click(
          document.querySelector('[data-test-subj="unmountNested"]')!
        ),
    },
  ] as Array<{
    name: string;
    nestedProps: NestedProps;
    act: () => Promise<void>;
  }>)(
    'closes only its own session when $name',
    async ({ nestedProps, act: action }) => {
      const { getByTestSubject, queryByTestSubject } =
        await renderWithNestedOpen(nestedProps);

      await interact(action);
      await flushCrossRoot();

      expect(onOuterClose).not.toHaveBeenCalled();
      expect(getByTestSubject('outer')).toBeInTheDocument();
      expect(queryByTestSubject('nested')).not.toBeInTheDocument();
      expect(sessionMainIds()).toEqual(['outer']);
    }
  );
});
