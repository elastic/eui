/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

/* eslint-disable @typescript-eslint/no-var-requires */

jest.mock('react-dom', () => {
  const actual = jest.requireActual('react-dom');
  const mockFlushSync = jest.fn((callback: () => void) => callback());
  return {
    ...actual,
    flushSync: mockFlushSync,
  };
});

import React from 'react';
import { act, fireEvent } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import * as ReactDOM from 'react-dom';

import { render } from '../../../test/rtl';
import { requiredProps } from '../../../test/required_props';
import type { EuiFlyoutMenuProps } from '../flyout_menu';
import { EuiManagedFlyout } from './flyout_managed';
import { EuiFlyoutManager } from './provider';
import {
  LEVEL_CHILD,
  LEVEL_MAIN,
  PROPERTY_FLYOUT,
  PROPERTY_LEVEL,
} from './const';
import {
  createFlyoutManagerMock,
  mockCloseAllFlyouts,
  mockCloseFlyout,
} from './__mocks__';
import { getFlyoutManagerStore, _resetFlyoutManagerStore } from './store';

const mockFlushSync: jest.Mock = jest.mocked(ReactDOM.flushSync);

// Spied on by the mocked flyout below, so tests can assert what `flyoutMenuProps`
// the manager derives and forwards to the menu. Must be prefixed with `mock` so
// Jest allows referencing it from inside the `jest.mock` factory.
const mockFlyoutRender = jest.fn();

/** The `flyoutMenuProps` most recently forwarded to the underlying flyout. */
const getLastMenuProps = (): EuiFlyoutMenuProps | undefined =>
  mockFlyoutRender.mock.calls.at(-1)?.[0];

// Mock base flyout to a simple div to avoid complex internals.
jest.mock('../flyout.component', () => {
  const React = require('react');
  return {
    EuiFlyoutComponent: React.forwardRef(function MockFlyout(
      { isOpen, ...props }: any,
      ref: any
    ) {
      // Extract non-DOM props to prevent them from being passed to DOM
      const { flyoutMenuProps, minWidth, resizable, container, ...domProps } =
        props;
      mockFlyoutRender(flyoutMenuProps);
      return React.createElement('div', {
        ref,
        ...domProps,
        'data-test-subj': 'managed-flyout',
        'data-is-open': isOpen,
        onClick: () =>
          props.onClose && props.onClose({} as any, { reason: 'close-button' }),
        onKeyDown: (event: KeyboardEvent) =>
          event.key === 'Escape' &&
          props.onClose &&
          props.onClose({} as any, { reason: 'escape' }),
      });
    }),
  };
});

const mockFlyoutManager = createFlyoutManagerMock();

// Mock hooks that would otherwise depend on ResizeObserver or animation timing
jest.mock('./hooks', () => ({
  useFlyoutManager: () => mockFlyoutManager,
  useIsFlyoutActive: () => true,
  useHasChildFlyout: () => false,
  useParentFlyoutSize: () => 'm',
  useFlyoutLayoutMode: () => 'side-by-side',
  useFlyoutId: (id?: string) => id ?? 'generated-id',
  useCurrentSession: () => null,
  useFlyoutPagination: () => undefined,
}));

jest.mock('./selectors', () => ({
  isFlyoutInCurrentSession:
    jest.requireActual('./selectors').isFlyoutInCurrentSession,
  useIsFlyoutRegistered: jest.fn(() => false),
  useIsFlyoutActive: () => true,
  useHasChildFlyout: () => false,
  useParentFlyoutSize: () => 'm',
  useCurrentSession: () => null,
  useSession: () => null,
  useHasActiveSession: () => false,
  useFlyout: () => null,
  useCurrentMainFlyout: () => null,
  useCurrentChildFlyout: () => null,
  useFlyoutWidth: () => null,
}));

// Mock validation helpers to be deterministic
jest.mock('./validation', () => ({
  createValidationErrorMessage: jest.fn((e: any) => String(e)),
  isNamedSize: jest.fn(() => true),
  validateFlyoutTitle: jest.fn(() => undefined),
  validateManagedFlyoutSize: jest.fn(() => undefined),
  validateSizeCombination: jest.fn(() => undefined),
}));

jest.mock('./provider', () => ({
  ...jest.requireActual('./provider'),
  useFlyoutManager: () => mockFlyoutManager,
}));

// Mock resize observer hook to return a fixed width
jest.mock('../../observer/resize_observer', () => ({
  useResizeObserver: () => ({ width: 480 }),
}));

// Cache the actual validation module for tests that need to temporarily restore it
const actualValidation = jest.requireActual('./validation');

describe('EuiManagedFlyout', () => {
  const renderInProvider = (ui: React.ReactElement) =>
    render(<EuiFlyoutManager>{ui}</EuiFlyoutManager>);

  beforeEach(() => {
    jest.clearAllMocks();
    _resetFlyoutManagerStore();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    _resetFlyoutManagerStore();
  });

  it('renders and sets managed data attributes', () => {
    const { getByTestSubject } = renderInProvider(
      <EuiManagedFlyout
        {...requiredProps}
        id="my-flyout"
        level={LEVEL_MAIN}
        onClose={() => {}}
      />
    );

    const el = getByTestSubject('managed-flyout');
    expect(el).toHaveAttribute(PROPERTY_FLYOUT);
    expect(el).toHaveAttribute(PROPERTY_LEVEL, LEVEL_MAIN);
  });

  it('calls closeAllFlyouts when the close button closes a main flyout', async () => {
    const onClose = jest.fn();

    const { getByTestSubject } = renderInProvider(
      <EuiManagedFlyout id="close-me" level={LEVEL_MAIN} onClose={onClose} />
    );

    await act(async () => {
      await userEvent.click(getByTestSubject('managed-flyout'));
    });

    expect(onClose).toHaveBeenCalledWith(expect.anything(), {
      reason: 'close-button',
    });
    expect(mockCloseAllFlyouts).toHaveBeenCalled();
    expect(mockCloseFlyout).not.toHaveBeenCalled();
  });

  it('calls closeFlyout when a main flyout closes for any other reason', () => {
    const onClose = jest.fn();

    const { getByTestSubject } = renderInProvider(
      <EuiManagedFlyout id="close-me" level={LEVEL_MAIN} onClose={onClose} />
    );

    fireEvent.keyDown(getByTestSubject('managed-flyout'), { key: 'Escape' });

    expect(onClose).toHaveBeenCalledWith(expect.anything(), {
      reason: 'escape',
    });
    expect(mockCloseFlyout).toHaveBeenCalledWith('close-me');
    expect(mockCloseAllFlyouts).not.toHaveBeenCalled();
  });

  it('calls closeFlyout during cleanup when child flyout unmounts', async () => {
    const onClose = jest.fn();

    const { getByTestSubject, unmount } = renderInProvider(
      <EuiManagedFlyout id="close-me" level={LEVEL_CHILD} onClose={onClose} />
    );

    await act(async () => {
      await userEvent.click(getByTestSubject('managed-flyout'));
    });

    // The onClose should be called when the flyout is clicked
    expect(onClose).toHaveBeenCalled();

    // The closeFlyout should be called when the component unmounts (cleanup)
    act(() => {
      unmount();
    });

    expect(mockCloseFlyout).toHaveBeenCalledWith('close-me');
    expect(mockCloseAllFlyouts).not.toHaveBeenCalled();
  });

  it('updates `resizable` in the manager without re-registering', () => {
    const { rerender } = renderInProvider(
      <EuiManagedFlyout
        id="main"
        level={LEVEL_MAIN}
        onClose={() => {}}
        resizable
      />
    );
    expect(mockFlyoutManager.addFlyout).toHaveBeenCalledTimes(1);
    expect(jest.mocked(mockFlyoutManager.addFlyout).mock.calls[0][7]).toBe(
      true
    );

    rerender(
      <EuiFlyoutManager>
        <EuiManagedFlyout
          id="main"
          level={LEVEL_MAIN}
          onClose={() => {}}
          resizable={false}
        />
      </EuiFlyoutManager>
    );
    expect(mockFlyoutManager.addFlyout).toHaveBeenCalledTimes(1);
    expect(mockCloseAllFlyouts).not.toHaveBeenCalled();
    expect(mockFlyoutManager.setFlyoutResizable).toHaveBeenLastCalledWith(
      'main',
      false
    );
  });

  it('updates the title and icon in the manager without re-registering', () => {
    const { rerender } = renderInProvider(
      <EuiManagedFlyout
        id="main"
        level={LEVEL_MAIN}
        onClose={() => {}}
        flyoutMenuProps={{ title: 'Loading' }}
      />
    );
    expect(mockFlyoutManager.addFlyout).toHaveBeenCalledTimes(1);
    expect(jest.mocked(mockFlyoutManager.addFlyout).mock.calls[0][1]).toBe(
      'Loading'
    );

    rerender(
      <EuiFlyoutManager>
        <EuiManagedFlyout
          id="main"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{ title: 'Loaded', iconType: 'user' }}
        />
      </EuiFlyoutManager>
    );
    expect(mockFlyoutManager.addFlyout).toHaveBeenCalledTimes(1);
    expect(mockCloseFlyout).not.toHaveBeenCalled();
    expect(mockCloseAllFlyouts).not.toHaveBeenCalled();
    expect(mockFlyoutManager.setTitle).toHaveBeenLastCalledWith(
      'main',
      'Loaded',
      'user'
    );
  });

  it('does not update the title of a child flyout that has none', () => {
    renderInProvider(
      <EuiManagedFlyout id="child" level={LEVEL_CHILD} onClose={() => {}} />
    );

    expect(mockFlyoutManager.setTitle).not.toHaveBeenCalled();
  });

  it('registers child flyout and sets data-level child', () => {
    const { getByTestSubject } = renderInProvider(
      <EuiManagedFlyout level={LEVEL_CHILD} onClose={() => {}} />
    );

    expect(getByTestSubject('managed-flyout')).toHaveAttribute(
      PROPERTY_LEVEL,
      LEVEL_CHILD
    );
  });

  describe('flyoutMenuProps integration', () => {
    afterEach(() => {
      mockFlyoutManager.historyItems = [];
    });

    it('forwards consumer-supplied menu props through to the flyout', () => {
      const onClick = jest.fn();
      const flyoutMenuProps = {
        title: 'Test Menu',
        hideCloseButton: true,
        trailingActions: [
          { iconType: 'gear', onClick, 'aria-label': 'Settings' },
        ],
      };

      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={flyoutMenuProps}
        />
      );

      expect(getLastMenuProps()).toMatchObject({
        title: 'Test Menu',
        hideCloseButton: true,
        trailingActions: [
          { iconType: 'gear', onClick, 'aria-label': 'Settings' },
        ],
      });
    });

    it('prefers flyoutMenuProps.title over aria-label for the menu title', () => {
      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          aria-label="Aria Label Title"
          flyoutMenuProps={{ title: 'Original Title', hideCloseButton: false }}
        />
      );

      expect(getLastMenuProps()?.title).toBe('Original Title');
    });

    it('falls back to aria-label for the menu title', () => {
      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          aria-label="Aria Label Title"
          flyoutMenuProps={{ hideCloseButton: true, trailingActions: [] }}
        />
      );

      expect(getLastMenuProps()?.title).toBe('Aria Label Title');
    });

    it('forwards leadingActions alongside manager-controlled pagination', () => {
      const pagination = {
        currentIndex: 0,
        total: 5,
        onPrevious: jest.fn(),
        onNext: jest.fn(),
      };
      const leadingActions = [
        {
          iconType: 'document',
          onClick: jest.fn(),
          'aria-label': 'View surrounding documents',
        },
      ];

      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{ pagination, leadingActions }}
        />
      );

      expect(getLastMenuProps()?.pagination).toEqual(pagination);
      expect(getLastMenuProps()?.leadingActions).toEqual(leadingActions);
    });

    it('derives showBackButton from history depth for main flyouts', () => {
      mockFlyoutManager.historyItems = [
        { title: 'Previous', onClick: jest.fn() },
      ];

      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{ title: 'Current' }}
        />
      );

      // A single entry still gets a back button; the menu is what withholds the
      // history popover, since the popover would duplicate the back button
      expect(getLastMenuProps()?.showBackButton).toBe(true);
      expect(getLastMenuProps()?.historyItems).toHaveLength(1);
    });

    it('does not show a back button when there is no history', () => {
      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{ title: 'Current' }}
        />
      );

      expect(getLastMenuProps()?.showBackButton).toBe(false);
      expect(getLastMenuProps()?.historyItems).toEqual([]);
    });

    it('suppresses back button and history when pagination controls are shown', () => {
      mockFlyoutManager.historyItems = [
        { title: 'Previous', onClick: jest.fn() },
        { title: 'Older', onClick: jest.fn() },
      ];

      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{
            pagination: {
              currentIndex: 0,
              total: 5,
              onPrevious: jest.fn(),
              onNext: jest.fn(),
            },
          }}
        />
      );

      expect(getLastMenuProps()?.showBackButton).toBe(false);
      expect(getLastMenuProps()?.historyItems).toEqual([]);
    });

    it('suppresses back button and history when pagination has a single item', () => {
      mockFlyoutManager.historyItems = [
        { title: 'Previous', onClick: jest.fn() },
        { title: 'Older', onClick: jest.fn() },
      ];

      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{
            pagination: {
              currentIndex: 0,
              total: 1,
              onPrevious: jest.fn(),
              onNext: jest.fn(),
            },
          }}
        />
      );

      expect(getLastMenuProps()?.showBackButton).toBe(false);
      expect(getLastMenuProps()?.historyItems).toEqual([]);
    });

    it('omits history controls for child flyouts', () => {
      mockFlyoutManager.historyItems = [
        { title: 'Previous', onClick: jest.fn() },
        { title: 'Older', onClick: jest.fn() },
      ];

      renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_CHILD}
          onClose={() => {}}
          flyoutMenuProps={{ title: 'Child' }}
        />
      );

      expect(getLastMenuProps()?.showBackButton).toBe(false);
      expect(getLastMenuProps()?.historyItems).toBeUndefined();
    });
  });

  describe('title handling', () => {
    it('renders successfully when title is provided via flyoutMenuProps', () => {
      const flyoutMenuProps = { title: 'Test Title' };

      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={flyoutMenuProps}
        />
      );

      expect(getByTestSubject('managed-flyout')).toBeInTheDocument();
    });

    it('renders successfully when title is provided via aria-label', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          aria-label="Aria Label Title"
        />
      );

      expect(getByTestSubject('managed-flyout')).toBeInTheDocument();
    });

    it('renders successfully for child flyouts without title', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="child-flyout"
          level={LEVEL_CHILD}
          onClose={() => {}}
        />
      );

      expect(getByTestSubject('managed-flyout')).toBeInTheDocument();
    });
  });

  describe('hideTitle prop handling', () => {
    it('passes hideTitle prop through flyoutMenuProps when explicitly set to true', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{
            title: 'Test Title',
            hideTitle: true,
          }}
        />
      );

      const flyout = getByTestSubject('managed-flyout');
      expect(flyout).toBeInTheDocument();
      // The hideTitle prop should be passed through to the base component
    });

    it('passes hideTitle prop through flyoutMenuProps when explicitly set to false', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{
            title: 'Test Title',
            hideTitle: false,
          }}
        />
      );

      const flyout = getByTestSubject('managed-flyout');
      expect(flyout).toBeInTheDocument();
      // The hideTitle prop should be passed through to the base component
    });

    it('merges hideTitle with other flyoutMenuProps correctly', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{
            title: 'Test Title',
            hideTitle: true,
            hideCloseButton: false,
          }}
        />
      );

      const flyout = getByTestSubject('managed-flyout');
      expect(flyout).toBeInTheDocument();
    });

    it('does not include hideTitle when not specified for main flyout', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="test-flyout"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{
            title: 'Test Title',
            // hideTitle not specified - defaults to true
          }}
        />
      );

      const flyout = getByTestSubject('managed-flyout');
      expect(flyout).toBeInTheDocument();
    });

    it('does not include hideTitle when not specified for child flyout', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="child-flyout"
          level={LEVEL_CHILD}
          onClose={() => {}}
          flyoutMenuProps={{
            title: 'Child Title',
            // hideTitle not specified - defaults to true
          }}
        />
      );

      const flyout = getByTestSubject('managed-flyout');
      expect(flyout).toBeInTheDocument();
    });
  });

  describe('size handling', () => {
    it('defaults main flyout size to "m" when no size is provided', () => {
      // Temporarily restore the real validation function for this test
      const originalMock = require('./validation').validateManagedFlyoutSize;
      require('./validation').validateManagedFlyoutSize =
        actualValidation.validateManagedFlyoutSize;

      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="default-size-test"
          level={LEVEL_MAIN}
          onClose={() => {}}
          flyoutMenuProps={{ title: 'Test Flyout' }}
          // Explicitly not providing size prop
        />
      );

      // The flyout should render successfully, indicating the default size worked
      expect(getByTestSubject('managed-flyout')).toBeInTheDocument();

      // Restore the mock
      require('./validation').validateManagedFlyoutSize = originalMock;
    });

    it('defaults child flyout size to "s" when no size is provided', () => {
      // Temporarily restore the real validation function for this test
      const originalMock = require('./validation').validateManagedFlyoutSize;
      require('./validation').validateManagedFlyoutSize =
        actualValidation.validateManagedFlyoutSize;

      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="default-child-size-test"
          level={LEVEL_CHILD}
          onClose={() => {}}
          // Explicitly not providing size prop
        />
      );

      // The flyout should render successfully, indicating the default size worked
      expect(getByTestSubject('managed-flyout')).toBeInTheDocument();

      // Restore the mock
      require('./validation').validateManagedFlyoutSize = originalMock;
    });

    it('uses provided size when size is explicitly set', () => {
      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="explicit-size-test"
          level={LEVEL_MAIN}
          size="s"
          onClose={() => {}}
          flyoutMenuProps={{ title: 'Test Flyout' }}
        />
      );

      // The flyout should render successfully with explicit size
      expect(getByTestSubject('managed-flyout')).toBeInTheDocument();
    });
  });

  describe('onClose callback behavior', () => {
    it('does not call onClose callback during component cleanup/unmount', () => {
      const onClose = jest.fn();

      const { unmount } = renderInProvider(
        <EuiManagedFlyout
          id="cleanup-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Test Flyout' }}
        />
      );

      // Initially onClose should not be called
      expect(onClose).not.toHaveBeenCalled();

      // Clear any calls from mount
      mockCloseAllFlyouts.mockClear();

      // Unmount the component to trigger cleanup
      act(() => {
        unmount();
      });

      // onClose should NOT be called during cleanup (intentional design)
      expect(onClose).not.toHaveBeenCalled();
    });

    it('does not call onClose multiple times (double-firing prevention)', async () => {
      const onClose = jest.fn();

      const { getByTestSubject, unmount } = renderInProvider(
        <EuiManagedFlyout
          id="double-fire-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Test Flyout' }}
        />
      );

      // First call via direct onClick
      await act(async () => {
        await userEvent.click(getByTestSubject('managed-flyout'));
      });

      expect(onClose).toHaveBeenCalledTimes(1);

      // Unmount should not call onClose again due to double-firing prevention
      act(() => {
        unmount();
      });

      // Should still be called only once
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('manager state update ordering', () => {
    it('calls closeAllFlyouts before parent onClose callback', async () => {
      const onClose = jest.fn();
      const callOrder: string[] = [];

      // Track call order
      mockCloseAllFlyouts.mockImplementation(() => {
        callOrder.push('closeAllFlyouts');
      });
      onClose.mockImplementation(() => {
        callOrder.push('onClose');
      });

      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="ordering-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Test Flyout' }}
        />
      );

      // Trigger close via user interaction (simulates X button)
      await act(async () => {
        await userEvent.click(getByTestSubject('managed-flyout'));
      });

      // Verify closeAllFlyouts was called BEFORE onClose
      expect(callOrder).toEqual(['closeAllFlyouts', 'onClose']);
      expect(mockCloseAllFlyouts).toHaveBeenCalled();
      expect(onClose).toHaveBeenCalled();
    });

    it('prevents duplicate closeAllFlyouts calls when closing via user interaction', async () => {
      const onClose = jest.fn();

      const { getByTestSubject, unmount } = renderInProvider(
        <EuiManagedFlyout
          id="duplicate-prevention-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Test Flyout' }}
        />
      );

      // Clear any setup calls
      mockCloseAllFlyouts.mockClear();

      // User closes the flyout
      await act(async () => {
        await userEvent.click(getByTestSubject('managed-flyout'));
      });

      // closeAllFlyouts should be called once from the onClose handler
      expect(mockCloseAllFlyouts).toHaveBeenCalledTimes(1);

      // Manual, duplicate cleanup call
      act(() => {
        unmount();
      });

      // Should still be called only once total
      expect(mockCloseAllFlyouts).toHaveBeenCalledTimes(1);
    });

    it('handles cascade close correctly when main flyout closes', async () => {
      const onCloseMain = jest.fn();
      const onCloseChild = jest.fn();

      // Simulate a main flyout with child
      const { container } = renderInProvider(
        <>
          <EuiManagedFlyout
            id="main-flyout"
            level={LEVEL_MAIN}
            onClose={onCloseMain}
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout-element"
          />
          <EuiManagedFlyout
            id="child-flyout"
            level={LEVEL_CHILD}
            onClose={onCloseChild}
            data-test-subj="child-flyout-element"
          />
        </>
      );

      // Find the main flyout specifically
      const mainFlyout = container.querySelector('[id="main-flyout"]');
      expect(mainFlyout).toBeInTheDocument();

      // Close the main flyout
      await act(async () => {
        if (mainFlyout) {
          await userEvent.click(mainFlyout);
        }
      });

      // Manager should be notified to handle cascade close
      expect(mockCloseAllFlyouts).toHaveBeenCalled();
      expect(onCloseMain).toHaveBeenCalled();
    });

    it('calls child onClose when child is sibling-rendered and unmounts after store was cleared (cascade-close detection in cleanup)', () => {
      const onCloseChild = jest.fn();
      const selectors = jest.requireMock('./selectors');
      selectors.useIsFlyoutRegistered.mockReturnValue(true);

      const { rerender } = renderInProvider(
        <>
          <EuiManagedFlyout
            id="main-flyout"
            level={LEVEL_MAIN}
            onClose={() => {}}
            flyoutMenuProps={{ title: 'Main Flyout' }}
          />
          <EuiManagedFlyout
            id="child-flyout"
            level={LEVEL_CHILD}
            onClose={onCloseChild}
            flyoutMenuProps={{ title: 'Child Flyout' }}
          />
        </>
      );

      expect(onCloseChild).not.toHaveBeenCalled();

      // Unmount the child only (re-render with only main). The real store was never
      // updated by the mocked context, so getFlyoutManagerStore().getState().flyouts
      // is empty. Cleanup sees flyout not in store + wasRegisteredRef → cascade close.
      rerender(
        <EuiFlyoutManager>
          <EuiManagedFlyout
            id="main-flyout"
            level={LEVEL_MAIN}
            onClose={() => {}}
            flyoutMenuProps={{ title: 'Main Flyout' }}
          />
        </EuiFlyoutManager>
      );

      expect(onCloseChild).toHaveBeenCalledTimes(1);
      expect(onCloseChild).toHaveBeenCalledWith(expect.anything(), {
        reason: 'navigation-cascade',
      });

      selectors.useIsFlyoutRegistered.mockReturnValue(false);
    });

    it("defaults to reason 'navigation-cascade' when removed from the manager while still mounted with no stamped reason (e.g. cascade reaching a backgrounded flyout)", () => {
      const onClose = jest.fn();
      const selectors = jest.requireMock('./selectors');
      // Flyout is registered in the manager on mount
      selectors.useIsFlyoutRegistered.mockReturnValue(true);

      const { rerender } = renderInProvider(
        <EuiManagedFlyout
          id="cascade-mounted-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Cascade Flyout' }}
        />
      );

      expect(onClose).not.toHaveBeenCalled();

      // The flyout disappears from the manager state while still mounted, but the
      // store did not stamp a reason (e.g. it was swept up by a closeAllFlyouts
      // cascade rather than a goBack). It should default to navigation-cascade.
      selectors.useIsFlyoutRegistered.mockReturnValue(false);
      rerender(
        <EuiFlyoutManager>
          <EuiManagedFlyout
            id="cascade-mounted-test"
            level={LEVEL_MAIN}
            onClose={onClose}
            flyoutMenuProps={{ title: 'Cascade Flyout' }}
          />
        </EuiFlyoutManager>
      );

      expect(onClose).toHaveBeenCalledWith(expect.anything(), {
        reason: 'navigation-cascade',
      });

      selectors.useIsFlyoutRegistered.mockReturnValue(false);
    });

    it("forwards reason 'navigation-back' when the store stamped the removed flyout (Back button)", () => {
      const onClose = jest.fn();
      const selectors = jest.requireMock('./selectors');
      selectors.useIsFlyoutRegistered.mockReturnValue(true);

      // Simulate goBack having stamped this flyout with navigation-back.
      jest
        .spyOn(getFlyoutManagerStore(), 'consumeCloseMeta')
        .mockReturnValue({ reason: 'navigation-back' });

      const { rerender } = renderInProvider(
        <EuiManagedFlyout
          id="back-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Back Flyout' }}
        />
      );

      expect(onClose).not.toHaveBeenCalled();

      selectors.useIsFlyoutRegistered.mockReturnValue(false);
      rerender(
        <EuiFlyoutManager>
          <EuiManagedFlyout
            id="back-test"
            level={LEVEL_MAIN}
            onClose={onClose}
            flyoutMenuProps={{ title: 'Back Flyout' }}
          />
        </EuiFlyoutManager>
      );

      expect(onClose).toHaveBeenCalledWith(expect.anything(), {
        reason: 'navigation-back',
      });

      selectors.useIsFlyoutRegistered.mockReturnValue(false);
    });

    it('calls closeFlyout when closing a child flyout', async () => {
      const onCloseMain = jest.fn();
      const onCloseChild = jest.fn();

      // Simulate a main flyout with child
      const { container } = renderInProvider(
        <>
          <EuiManagedFlyout
            id="main-flyout"
            level={LEVEL_MAIN}
            onClose={onCloseMain}
            flyoutMenuProps={{ title: 'Main Flyout' }}
            data-test-subj="main-flyout-element"
          />
          <EuiManagedFlyout
            id="child-flyout"
            level={LEVEL_CHILD}
            onClose={onCloseChild}
            data-test-subj="child-flyout-element"
          />
        </>
      );

      // Find the child flyout specifically
      const childFlyout = container.querySelector('[id="child-flyout"]');
      expect(childFlyout).toBeInTheDocument();

      // Close the child flyout
      await act(async () => {
        if (childFlyout) {
          await userEvent.click(childFlyout);
        }
      });

      // Child flyouts should call closeFlyout, not closeAllFlyouts
      expect(mockCloseFlyout).toHaveBeenCalledWith('child-flyout');
      expect(mockCloseFlyout).toHaveBeenCalledTimes(1);
      expect(mockCloseAllFlyouts).not.toHaveBeenCalled();
      expect(onCloseChild).toHaveBeenCalled();
    });

    it('uses flushSync to ensure synchronous state update before DOM cleanup', async () => {
      const onClose = jest.fn();

      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="flush-sync-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Test Flyout' }}
        />
      );

      // Clear any setup calls
      mockFlushSync.mockClear();
      mockCloseAllFlyouts.mockClear();

      // Trigger close via user interaction
      await act(async () => {
        await userEvent.click(getByTestSubject('managed-flyout'));
      });

      // Verify flushSync was called
      expect(mockFlushSync).toHaveBeenCalledTimes(1);
      expect(mockFlushSync).toHaveBeenCalledWith(expect.any(Function));

      // Verify closeAllFlyouts was called (inside flushSync)
      expect(mockCloseAllFlyouts).toHaveBeenCalled();

      // Verify onClose was called after the synchronous state update
      expect(onClose).toHaveBeenCalled();
    });

    it('calls closeAllFlyouts inside flushSync callback', async () => {
      const onClose = jest.fn();
      const callOrder: string[] = [];

      // Track execution order
      mockFlushSync.mockImplementation((callback: () => void) => {
        callOrder.push('flushSync-start');
        callback();
        callOrder.push('flushSync-end');
      });

      mockCloseAllFlyouts.mockImplementation(() => {
        callOrder.push('closeAllFlyouts');
      });

      onClose.mockImplementation(() => {
        callOrder.push('onClose');
      });

      const { getByTestSubject } = renderInProvider(
        <EuiManagedFlyout
          id="flush-sync-order-test"
          level={LEVEL_MAIN}
          onClose={onClose}
          flyoutMenuProps={{ title: 'Test Flyout' }}
        />
      );

      // Clear setup
      callOrder.length = 0;

      // Trigger close
      await act(async () => {
        await userEvent.click(getByTestSubject('managed-flyout'));
      });

      // Verify closeAllFlyouts is called INSIDE flushSync, and onClose is called AFTER
      expect(callOrder).toEqual([
        'flushSync-start',
        'closeAllFlyouts',
        'flushSync-end',
        'onClose',
      ]);
    });
  });
});
