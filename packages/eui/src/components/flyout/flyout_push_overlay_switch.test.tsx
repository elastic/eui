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
import { _resetFlyoutManagerStore } from './manager/store';

const CONTAINER_ID = 'switch-test-container';
const WIDE = 1200;
const NARROW = 800;
const HISTORY_KEY = Symbol('switch-test');

// jsdom doesn't lay out, so the container width is whatever the test says.
// Only the container is measured through this mock. Every other element gets
// a fixed width.
let mockContainerWidth = WIDE;
jest.mock('../observer/resize_observer', () => ({
  useResizeObserver: (element: HTMLElement | null) => ({
    width: element?.id === CONTAINER_ID ? mockContainerWidth : 300,
    height: 0,
  }),
}));

describe('EuiFlyout crossing pushMinBreakpoint', () => {
  let containerEl: HTMLDivElement;

  beforeEach(() => {
    _resetFlyoutManagerStore();
    mockContainerWidth = WIDE;
    containerEl = document.createElement('div');
    containerEl.id = CONTAINER_ID;
    document.body.appendChild(containerEl);
  });

  afterEach(() => {
    containerEl.remove();
    _resetFlyoutManagerStore();
  });

  // `l` is 992px, so WIDE pushes and NARROW does not.
  const pushMinBreakpoint = 'l';

  describe('a nested flyout whose open state lives in the outer flyout', () => {
    const onOuterClose = jest.fn();

    // The nested flyout is a main flyout (`session="start"`) in the same history
    // group as the outer one, unless a test overrides these props. A push main
    // flyout inside another flyout needs `EuiPortal` to be positioned against
    // the window.
    type NestedProps = Partial<React.ComponentProps<typeof EuiFlyout>>;

    const NestedFlyoutOwner = ({
      nestedProps,
    }: {
      nestedProps: NestedProps;
    }) => {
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
                pushMinBreakpoint={pushMinBreakpoint}
                container={containerEl}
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

    const tree = (nestedProps: NestedProps = {}) => (
      <EuiFlyoutManager>
        <EuiFlyout
          id="outer"
          type="push"
          pushMinBreakpoint={pushMinBreakpoint}
          container={containerEl}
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

    const openNestedThenResize = async (
      from: number,
      to: number,
      nestedProps: NestedProps = {}
    ) => {
      mockContainerWidth = from;
      const result = render(tree(nestedProps));
      await flushCrossRoot();

      await act(() => userEvent.click(result.getByTestSubject('openNested')));
      await flushCrossRoot();

      mockContainerWidth = to;
      result.rerender(tree(nestedProps));
      await flushCrossRoot();
      return result;
    };

    const openNestedThenNarrow = (nestedProps: NestedProps = {}) =>
      openNestedThenResize(WIDE, NARROW, nestedProps);

    const openNestedThenWiden = (nestedProps: NestedProps = {}) =>
      openNestedThenResize(NARROW, WIDE, nestedProps);

    beforeEach(() => onOuterClose.mockClear());

    it.each([
      { name: 'shares its history group', nestedProps: {} },
      {
        name: 'sets pushMinBreakpoint="xs"',
        nestedProps: { pushMinBreakpoint: 'xs' },
      },
      { name: 'sets type="overlay"', nestedProps: { type: 'overlay' } },
      {
        name: 'has its own history group',
        nestedProps: { historyKey: undefined },
      },
      {
        name: 'is a child flyout',
        nestedProps: { session: undefined, historyKey: undefined },
      },
    ] as Array<{ name: string; nestedProps: NestedProps }>)(
      'keeps the outer flyout open when the nested flyout $name',
      async ({ nestedProps }) => {
        const { getByTestSubject } = await openNestedThenNarrow(nestedProps);

        expect(onOuterClose).not.toHaveBeenCalled();
        expect(getByTestSubject('outer')).toBeInTheDocument();
        expect(sessionMainIds()).toContain('outer');
      }
    );

    // A nested main flyout puts the outer flyout's session in the background,
    // so the outer flyout keeps push mode and its content isn't remounted.
    it.each([
      { name: 'shares its history group', nestedProps: {} },
      {
        name: 'has its own history group',
        nestedProps: { historyKey: undefined },
      },
    ] as Array<{ name: string; nestedProps: NestedProps }>)(
      'keeps a nested main flyout open when it $name',
      async ({ nestedProps }) => {
        const { container, getByTestSubject } = await openNestedThenNarrow(
          nestedProps
        );

        // Pushed flyouts render in place. Overlay flyouts render in a portal.
        expect(container.contains(getByTestSubject('outer'))).toBe(true);
        expect(getByTestSubject('nested')).toBeInTheDocument();
        expect(sessionMainIds()).toEqual(['outer', 'nested']);
      }
    );

    it('switches the outer flyout to the current mode when it is active again', async () => {
      // The outer flyout switches mode as soon as the nested session is gone,
      // which remounts the component that owns the nested flyout's open state
      // before `onClose` runs. Setting that state would warn on React 17.
      const { container, getByTestSubject, queryByTestSubject } =
        await openNestedThenNarrow({ onClose: () => {} });

      // Below the breakpoint the nested flyout is an overlay, so Esc closes it.
      await act(async () => {
        await userEvent.keyboard('{Escape}');
      });
      await flushCrossRoot();

      expect(queryByTestSubject('nested')).not.toBeInTheDocument();
      expect(sessionMainIds()).toEqual(['outer']);
      expect(container.contains(getByTestSubject('outer'))).toBe(false);
      expect(onOuterClose).not.toHaveBeenCalled();
    });

    describe('a backgrounded outer flyout', () => {
      it('does not close on Escape while the nested flyout is an overlay', async () => {
        await openNestedThenResize(NARROW, NARROW, { onClose: () => {} });

        await act(async () => {
          await userEvent.keyboard('{Escape}');
        });
        await flushCrossRoot();

        expect(onOuterClose).not.toHaveBeenCalled();
      });

      // The outer flyout keeps rendering in a portal while it is in the
      // background, but it is a push flyout now, so it ignores Escape.
      it('does not close on Escape after the container grows to the push width', async () => {
        const { container, getByTestSubject } = await openNestedThenWiden({
          onClose: () => {},
        });

        expect(container.contains(getByTestSubject('outer'))).toBe(false);

        await act(async () => {
          await userEvent.keyboard('{Escape}');
        });
        await flushCrossRoot();

        expect(onOuterClose).not.toHaveBeenCalled();
        expect(sessionMainIds()).toEqual(['outer', 'nested']);
      });
    });
  });
});
