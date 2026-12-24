/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import { act, fireEvent } from '@testing-library/react';
import { requiredProps } from '../../test';
import { render, within } from '../../test/rtl';

import {
  EuiGlobalToastList,
  Toast,
  TOAST_FADE_OUT_MS,
  CLEAR_ALL_TOASTS_THRESHOLD_DEFAULT,
} from './global_toast_list';

jest.useFakeTimers();

describe('EuiGlobalToastList', () => {
  test('is rendered', () => {
    const { container } = render(
      <EuiGlobalToastList
        {...requiredProps}
        dismissToast={() => {}}
        toastLifeTimeMs={5}
      />
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  describe('props', () => {
    describe('toasts', () => {
      test('is rendered', () => {
        const toasts: Toast[] = [
          {
            title: 'A',
            text: 'a',
            color: 'success',
            iconType: 'check',
            'data-test-subj': 'a',
            id: 'a',
          },
          {
            title: 'B',
            text: 'b',
            color: 'danger',
            iconType: 'warning',
            'data-test-subj': 'b',
            id: 'b',
          },
        ];

        const { container } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
          />
        );

        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('side', () => {
      test('can be changed to left', () => {
        const toasts: Toast[] = [
          {
            title: 'A',
            text: 'a',
            color: 'success',
            iconType: 'check',
            'data-test-subj': 'a',
            id: 'a',
          },
          {
            title: 'B',
            text: 'b',
            color: 'danger',
            iconType: 'warning',
            'data-test-subj': 'b',
            id: 'b',
          },
        ];

        const { container } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            side="left"
          />
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });

    describe('dismissToast', () => {
      test('is called when a toast is clicked', () => {
        const dismissToastSpy = jest.fn();
        const { getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={[
              {
                'data-test-subj': 'b',
                id: 'b',
              },
            ]}
            dismissToast={dismissToastSpy}
            toastLifeTimeMs={100}
          />
        );

        const toastB = getByTestSubject('b');
        const closeButton = within(toastB).getByTestSubject('toastCloseButton');
        fireEvent.click(closeButton);

        act(() => {
          jest.advanceTimersByTime(TOAST_FADE_OUT_MS - 1);
        });
        expect(dismissToastSpy).not.toHaveBeenCalled();
        act(() => {
          jest.advanceTimersByTime(1);
        });
        expect(dismissToastSpy).toHaveBeenCalled();
      });

      test('is called when the toast lifetime elapses', () => {
        const TOAST_LIFE_TIME_MS = 5;
        const dismissToastSpy = jest.fn();
        render(
          <EuiGlobalToastList
            toasts={[
              {
                'data-test-subj': 'b',
                id: 'b',
              },
            ]}
            dismissToast={dismissToastSpy}
            toastLifeTimeMs={TOAST_LIFE_TIME_MS}
          />
        );

        act(() => {
          jest.advanceTimersByTime(TOAST_LIFE_TIME_MS + TOAST_FADE_OUT_MS - 1);
        });
        expect(dismissToastSpy).not.toHaveBeenCalled();
        act(() => {
          jest.advanceTimersByTime(1);
        });
        expect(dismissToastSpy).toHaveBeenCalled();
      });

      test('toastLifeTimeMs is overrideable by individidual toasts', () => {
        const TOAST_LIFE_TIME_MS = 10;
        const TOAST_LIFE_TIME_MS_OVERRIDE = 100;
        const dismissToastSpy = jest.fn();
        render(
          <EuiGlobalToastList
            toasts={[
              {
                'data-test-subj': 'b',
                id: 'b',
                toastLifeTimeMs: TOAST_LIFE_TIME_MS_OVERRIDE,
              },
            ]}
            dismissToast={dismissToastSpy}
            toastLifeTimeMs={TOAST_LIFE_TIME_MS}
          />
        );

        const notYetTime = TOAST_LIFE_TIME_MS + TOAST_FADE_OUT_MS;
        const nowItsTime = TOAST_LIFE_TIME_MS_OVERRIDE + TOAST_FADE_OUT_MS;
        act(() => {
          jest.advanceTimersByTime(notYetTime);
        });
        expect(dismissToastSpy).not.toHaveBeenCalled();
        act(() => {
          jest.advanceTimersByTime(nowItsTime - notYetTime);
        });
        expect(dismissToastSpy).toHaveBeenCalled();
      });
    });

    describe('clear all toasts button', () => {
      const createMockToasts = (toastCount: number) =>
        Array.from(new Array(toastCount)).map((_, idx) => ({
          id: String(idx),
          'data-test-subj': String(idx),
        }));

      const sharedProps = {
        toastLifeTimeMs: 10,
        dismissToast: jest.fn(),
        toasts: createMockToasts(CLEAR_ALL_TOASTS_THRESHOLD_DEFAULT),
      };

      afterEach(() => {
        sharedProps.dismissToast.mockClear();
      });

      test('is not visible when the showClearAllButtonAt prop is set to 0', () => {
        const { queryByTestSubject } = render(
          <EuiGlobalToastList {...sharedProps} showClearAllButtonAt={0} />
        );

        expect(
          queryByTestSubject('euiClearAllToastsButton')
        ).not.toBeInTheDocument();
      });

      it('is not visible when the number of toasts to be displayed is below the set toast dismiss threshold', () => {
        const TOAST_COUNT = CLEAR_ALL_TOASTS_THRESHOLD_DEFAULT - 1;

        const { queryByTestSubject } = render(
          <EuiGlobalToastList
            {...sharedProps}
            toasts={createMockToasts(TOAST_COUNT)}
          />
        );

        expect(
          queryByTestSubject('euiClearAllToastsButton')
        ).not.toBeInTheDocument();
      });

      test('is displayed when the number of toasts to be displayed equals the internal default threshold value', () => {
        const { getByTestSubject } = render(
          <EuiGlobalToastList {...sharedProps} />
        );

        expect(getByTestSubject('euiClearAllToastsButton')).toBeInTheDocument();
      });

      test('is visible when the number of toasts to be displayed exceeds the threshold value set with the showClearAllButtonAt prop', () => {
        const TOAST_COUNT = 5;

        const { getByTestSubject } = render(
          <EuiGlobalToastList
            {...sharedProps}
            toasts={createMockToasts(TOAST_COUNT)}
            showClearAllButtonAt={TOAST_COUNT - 1}
          />
        );

        expect(getByTestSubject('euiClearAllToastsButton')).toBeInTheDocument();
      });

      test('fires the optional onClearAllToasts callback if provided when the clear toast button is clicked', () => {
        const onClearAllToastsSpy = jest.fn();

        const TOAST_COUNT = 5;

        const { getByTestSubject } = render(
          <EuiGlobalToastList
            {...sharedProps}
            toasts={createMockToasts(TOAST_COUNT)}
            onClearAllToasts={onClearAllToastsSpy}
          />
        );

        fireEvent.click(getByTestSubject('euiClearAllToastsButton'));

        expect(onClearAllToastsSpy).toHaveBeenCalledTimes(1);
        expect(sharedProps.dismissToast).toHaveBeenCalledTimes(TOAST_COUNT);
      });
    });

    describe('showNotificationBadge', () => {
      const badgeSelector = 'euiGlobalToastListNotificationBadge';

      const toasts: Toast[] = [
        { id: 'a', 'data-test-subj': 'toast-a' },
        { id: 'b', 'data-test-subj': 'toast-b' },
      ];

      it('is not rendered by default', () => {
        const { queryByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
          />
        );

        expect(queryByTestSubject(badgeSelector)).not.toBeInTheDocument();
      });

      it('renders when showNotificationBadge is true and toasts are present', () => {
        const { queryByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            showNotificationBadge
          />
        );

        expect(queryByTestSubject(badgeSelector)).toBeInTheDocument();
      });

      it('displays the number of toasts', () => {
        const { getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            showNotificationBadge
          />
        );

        expect(getByTestSubject(badgeSelector)).toHaveTextContent(
          String(toasts.length)
        );
      });

      it('is not rendered when there are no toasts', () => {
        const { queryByTestSubject } = render(
          <EuiGlobalToastList
            toasts={[]}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
          />
        );

        expect(queryByTestSubject(badgeSelector)).not.toBeInTheDocument();
      });

      it('is not rendered when showNotificationBadge is false', () => {
        const { queryByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            showNotificationBadge={false}
          />
        );

        expect(queryByTestSubject(badgeSelector)).not.toBeInTheDocument();
      });

      it('is not rendered for a single toast', () => {
        const { queryByTestSubject } = render(
          <EuiGlobalToastList
            toasts={[{ id: 'a', 'data-test-subj': 'toast-a' }]}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            showNotificationBadge
          />
        );

        expect(queryByTestSubject(badgeSelector)).not.toBeInTheDocument();
      });

      it('is removed from the DOM once all toasts are dismissed', () => {
        const dismissToast = jest.fn();
        const { queryByTestSubject, getByTestSubject, rerender } = render(
          <EuiGlobalToastList
            toasts={[
              { id: 'a', 'data-test-subj': 'toast-a' },
              { id: 'b', 'data-test-subj': 'toast-b' },
            ]}
            dismissToast={dismissToast}
            toastLifeTimeMs={5}
            showNotificationBadge
          />
        );

        expect(queryByTestSubject(badgeSelector)).toBeInTheDocument();

        fireEvent.click(
          within(getByTestSubject('toast-a')).getByTestSubject(
            'toastCloseButton'
          )
        );

        act(() => {
          jest.advanceTimersByTime(TOAST_FADE_OUT_MS);
        });

        rerender(
          <EuiGlobalToastList
            toasts={[]}
            dismissToast={dismissToast}
            toastLifeTimeMs={5}
            showNotificationBadge
          />
        );

        expect(queryByTestSubject(badgeSelector)).not.toBeInTheDocument();
      });
    });

    describe('stacked', () => {
      const toasts: Toast[] = [
        { id: 'a', title: 'A', 'data-test-subj': 'toast-a' },
        { id: 'b', title: 'B', 'data-test-subj': 'toast-b' },
        { id: 'c', title: 'C', 'data-test-subj': 'toast-c' },
        { id: 'd', title: 'D', 'data-test-subj': 'toast-d' },
      ];

      const stackItem = (toast: HTMLElement) =>
        toast.closest('[data-test-subj="euiGlobalToastListStackItem"]');

      it('stacks the three newest toasts by default', () => {
        const { getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
          />
        );

        expect(getByTestSubject('euiGlobalToastListStack')).toBeInTheDocument();
        expect(stackItem(getByTestSubject('toast-a'))).toHaveAttribute(
          'data-stack-hidden',
          'true'
        );
        expect(stackItem(getByTestSubject('toast-d'))).toHaveAttribute(
          'data-stack-front',
          'true'
        );
      });

      it('renders every toast when stacked is false', () => {
        const { getByTestSubject, queryByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            stacked={false}
          />
        );

        expect(getByTestSubject('toast-a')).toBeInTheDocument();
        expect(getByTestSubject('toast-d')).toBeInTheDocument();
        expect(
          queryByTestSubject('euiGlobalToastListStack')
        ).not.toBeInTheDocument();
      });

      it('shows the three newest toasts and keeps the badge on the front one', () => {
        const { getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            stacked
            showNotificationBadge
          />
        );

        expect(stackItem(getByTestSubject('toast-a'))).toHaveAttribute(
          'data-stack-hidden',
          'true'
        );
        expect(stackItem(getByTestSubject('toast-b'))).not.toHaveAttribute(
          'data-stack-hidden'
        );
        expect(stackItem(getByTestSubject('toast-b'))).toHaveAttribute(
          'inert',
          ''
        );
        expect(stackItem(getByTestSubject('toast-d'))).toHaveAttribute(
          'data-stack-front',
          'true'
        );
        expect(stackItem(getByTestSubject('toast-d'))).toContainElement(
          getByTestSubject('euiGlobalToastListNotificationBadge')
        );
        expect(
          getByTestSubject('euiGlobalToastListNotificationBadge')
        ).toHaveTextContent('4');
        expect(getByTestSubject('euiClearAllToastsButton')).toBeInTheDocument();
      });

      it('puts the front toast before older toasts in the tab order', () => {
        const { getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            stacked
          />
        );

        const front = stackItem(getByTestSubject('toast-d'))!;
        const older = stackItem(getByTestSubject('toast-a'))!;
        const clearAll = getByTestSubject('euiClearAllToastsButton');

        expect(
          front.compareDocumentPosition(older) &
            Node.DOCUMENT_POSITION_FOLLOWING
        ).toBeTruthy();
        expect(
          older.compareDocumentPosition(clearAll) &
            Node.DOCUMENT_POSITION_FOLLOWING
        ).toBeTruthy();
      });

      it('scrolls an older toast into view when it is focused', () => {
        const { getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            stacked
          />
        );

        fireEvent.focus(
          within(getByTestSubject('toast-d')).getByTestSubject(
            'toastCloseButton'
          )
        );

        const older = stackItem(getByTestSubject('toast-a'))!;
        const scrollIntoView = jest.fn();
        older.scrollIntoView = scrollIntoView;

        fireEvent.focus(
          within(getByTestSubject('toast-a')).getByTestSubject(
            'toastCloseButton'
          )
        );

        expect(scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });
      });

      it('expands every toast on hover so each one can be used', () => {
        const { getByRole, getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            stacked
          />
        );

        fireEvent.mouseEnter(getByRole('log'));

        expect(stackItem(getByTestSubject('toast-a'))).not.toHaveAttribute(
          'data-stack-hidden'
        );
        expect(stackItem(getByTestSubject('toast-a'))).not.toHaveAttribute(
          'inert'
        );
        expect(stackItem(getByTestSubject('toast-c'))).not.toHaveAttribute(
          'inert'
        );
        expect(getByTestSubject('euiGlobalToastListStack')).toHaveAttribute(
          'data-expanded',
          'true'
        );
      });

      it('collapses again when the pointer leaves', () => {
        const { getByRole, getByTestSubject } = render(
          <EuiGlobalToastList
            toasts={toasts}
            dismissToast={() => {}}
            toastLifeTimeMs={5}
            stacked
          />
        );

        fireEvent.mouseEnter(getByRole('log'));
        fireEvent.mouseLeave(getByRole('log'));

        expect(stackItem(getByTestSubject('toast-a'))).toHaveAttribute(
          'data-stack-hidden',
          'true'
        );
      });
    });

    test('role', () => {
      const { queryByRole } = render(
        <EuiGlobalToastList
          dismissToast={() => {}}
          toastLifeTimeMs={5}
          role="alert"
        />
      );

      expect(queryByRole('alert')).toBeInTheDocument();
      expect(queryByRole('log')).not.toBeInTheDocument();
    });
  });
});
