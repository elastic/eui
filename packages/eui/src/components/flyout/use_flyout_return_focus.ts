/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  FocusEvent,
  FocusEventHandler,
  MutableRefObject,
  useCallback,
  useLayoutEffect,
  useRef,
} from 'react';
import type { EuiFocusTrapProps } from '../focus_trap';
import { PROPERTY_FLYOUT } from './manager/const';
import { isFlyoutInCurrentSession } from './manager/selectors';
import { getFlyoutManagerStore } from './manager/store';

type ReturnFocus = NonNullable<EuiFocusTrapProps['returnFocus']>;
type HowToReturnFocus = boolean | FocusOptions;

const resolveReturnFocus = (
  returnFocus: ReturnFocus,
  trigger: Element
): HowToReturnFocus =>
  typeof returnFocus === 'function' ? returnFocus(trigger) : returnFocus;

/**
 * Focus returns scheduled by flyouts that just unmounted, keyed by
 * timeout. A flyout mounting before they run (e.g. one remounted by a changed
 * `key`) cancels them, so focus isn't pulled away from a flyout that is open.
 */
const pendingReturnFocus = new Map<ReturnType<typeof setTimeout>, Element>();

/**
 * Step 1, at unmount, before the DOM is removed: whether the user left focus
 * somewhere a return is appropriate. Focus in another flyout passes because
 * that flyout may be closing too; step 2 catches it if not.
 */
const mayReturnFocusOnUnmount = (isFocusOwned: boolean) => {
  const active = document.activeElement;
  return (
    isFocusOwned ||
    !active ||
    active === document.body ||
    !!active.closest('.euiFlyout')
  );
};

/** Step 2, once everything closing alongside the flyout has unmounted. */
const isFocusStranded = () => {
  const active = document.activeElement;
  return !active || active === document.body || !active.isConnected;
};

/**
 * Inactive managed sessions stay mounted but are moved off-screen, so focus
 * inside one would be invisible.
 */
const isInInactiveSession = (element: Element) => {
  const owner = element.closest(`[${PROPERTY_FLYOUT}]`);
  return (
    !!owner &&
    !isFlyoutInCurrentSession(getFlyoutManagerStore().getState(), owner.id)
  );
};

/**
 * A flyout opened while nothing was focused captures `<body>`, which isn't
 * a trigger worth returning to.
 */
const isUsableTrigger = (element: Element | null): element is Element =>
  !!element && element.isConnected && element !== document.body;

/** Step 3: apply `returnFocus` the way `react-focus-lock` does. */
const returnFocusToTrigger = (
  trigger: Element,
  howToReturnFocus: HowToReturnFocus
) => {
  if (
    !howToReturnFocus ||
    !(trigger instanceof HTMLElement) ||
    !isUsableTrigger(trigger) ||
    isInInactiveSession(trigger)
  ) {
    return;
  }

  trigger.focus(
    typeof howToReturnFocus === 'object' ? howToReturnFocus : undefined
  );
};

export interface UseFlyoutReturnFocusParams {
  /** Whether the flyout's `EuiFocusTrap` is disabled. */
  isFocusTrapDisabled: boolean;
  /** Whether the flyout is in a managed session that isn't active. */
  isInBackgroundedSession: boolean;
  /**
   * Whether the flyout moves focus into itself when its trap is replaced
   * while it stays mounted, as when an overlay becomes a push flyout. The
   * trap then doesn't return focus to the trigger.
   */
  isFocusKeptInFlyout: boolean;
  returnFocus: EuiFocusTrapProps['returnFocus'];
  /** The element that was focused when the flyout mounted. */
  triggerRef: MutableRefObject<Element | null>;
  onFocus?: FocusEventHandler<HTMLElement>;
  onBlur?: FocusEventHandler<HTMLElement>;
}

/**
 * Returns focus to the trigger element when a flyout unmounts after its
 * `EuiFocusTrap` was disabled at any point, as for pushed flyouts and flyouts
 * in a backgrounded session. A disabled trap doesn't return focus when it
 * unmounts, and a trap enabled again may have saved the wrong element, such as
 * `<body>` when the trigger was disabled. Flyouts whose trap was always active
 * are skipped because the trap already returns focus. Focus is returned only
 * when:
 * - the flyout owned focus, or focus was on `<body>` or in another flyout,
 *   when it unmounted, and
 * - after everything closing with it has unmounted, focus is on `<body>` or
 *   a removed element, and
 * - `returnFocus` allows it, and the trigger is connected and not in an
 *   inactive managed session.
 *
 * Returns `onFocus` and `onBlur` handlers for the flyout element, composed
 * with the ones passed in, and `trapReturnFocus` for the trap's `returnFocus`.
 */
export const useFlyoutReturnFocus = ({
  isFocusTrapDisabled,
  isInBackgroundedSession,
  isFocusKeptInFlyout,
  returnFocus = true,
  triggerRef,
  onFocus: _onFocus,
  onBlur: _onBlur,
}: UseFlyoutReturnFocusParams) => {
  const latest = useRef({
    hasFocusTrapBeenDisabled: false,
    isFocusTrapDisabledByClick: false,
    isUnmounting: false,
    isFocusKeptInFlyout,
    isFocusTrapDisabled,
    isInBackgroundedSession,
    returnFocus,
  });
  // The trap resets its own click-disabled state when it is enabled again.
  if (latest.current.isFocusTrapDisabled && !isFocusTrapDisabled) {
    latest.current.isFocusTrapDisabledByClick = false;
  }
  latest.current.hasFocusTrapBeenDisabled ||= isFocusTrapDisabled;
  latest.current.isFocusKeptInFlyout = isFocusKeptInFlyout;
  latest.current.isFocusTrapDisabled = isFocusTrapDisabled;
  latest.current.isInBackgroundedSession = isInBackgroundedSession;
  latest.current.returnFocus = returnFocus;

  // react-focus-lock returns focus with the props a trap had before it was
  // disabled, so this reads the current values from `latest`. A trap that
  // declines to return focus keeps its saved trigger and reuses it when
  // enabled again, so a backgrounded flyout leaves focus where it is and
  // still returns it to its trigger later.
  const trapDecisionRef = useRef<HowToReturnFocus>();
  // `EuiFocusTrap` disables itself on an outside click when
  // `clickOutsideDisables` is set. That state isn't visible from outside the
  // trap, so the flyout reports it here.
  const onFocusTrapDisabledByClick = useCallback(() => {
    latest.current.hasFocusTrapBeenDisabled = true;
    latest.current.isFocusTrapDisabledByClick = true;
  }, []);
  const trapReturnFocus = useCallback((returnTo: Element) => {
    const {
      isFocusKeptInFlyout,
      isInBackgroundedSession,
      isUnmounting,
      returnFocus,
    } = latest.current;
    if (isInBackgroundedSession) return false;
    // A trap asked while the flyout stays mounted is being replaced, as when
    // an overlay becomes a push flyout that takes focus itself.
    if (isFocusKeptInFlyout && !isUnmounting) return false;
    trapDecisionRef.current = resolveReturnFocus(returnFocus, returnTo);
    return trapDecisionRef.current;
  }, []);

  // React focus events bubble through portals, so this also covers focus in
  // content the flyout renders elsewhere in the DOM, such as popovers and
  // child flyouts.
  const isFocusOwnedRef = useRef(false);
  const onFocus = useCallback(
    (event: FocusEvent<HTMLElement>) => {
      isFocusOwnedRef.current = true;
      _onFocus?.(event);
    },
    [_onFocus]
  );
  const onBlur = useCallback(
    (event: FocusEvent<HTMLElement>) => {
      isFocusOwnedRef.current = false;
      _onBlur?.(event);
    },
    [_onBlur]
  );

  useLayoutEffect(() => {
    // A flyout replacing one that just closed captured its trigger after the
    // closing flyout's DOM was removed, which is `<body>` or a removed
    // element, so take over the closing flyout's trigger.
    pendingReturnFocus.forEach((pendingTrigger, timeout) => {
      clearTimeout(timeout);
      if (
        !isUsableTrigger(triggerRef.current) &&
        isUsableTrigger(pendingTrigger)
      ) {
        triggerRef.current = pendingTrigger;
      }
    });
    pendingReturnFocus.clear();
  }, [triggerRef]);

  // Layout cleanup runs before the DOM is removed, while focus still shows
  // where the user left it.
  useLayoutEffect(() => {
    // Strict mode runs the cleanup and this setup again without unmounting.
    latest.current.isUnmounting = false;
    return () => {
      latest.current.isUnmounting = true;
      const {
        hasFocusTrapBeenDisabled,
        isFocusTrapDisabled,
        isFocusTrapDisabledByClick,
        returnFocus,
      } = latest.current;
      const trigger = triggerRef.current;
      if (!hasFocusTrapBeenDisabled || !returnFocus || !trigger) return;
      if (!mayReturnFocusOnUnmount(isFocusOwnedRef.current)) return;

      // Wait for sibling flyouts in the same history group, portalled
      // content, and child flyout focus traps that pull focus back to
      // themselves before releasing it.
      const timeout = setTimeout(() => {
        pendingReturnFocus.delete(timeout);
        if (!isFocusStranded()) return;
        // An active trap asks `returnFocus` as it unmounts, so its answer is
        // reused and a `returnFocus` callback runs once per close.
        const trapDecision =
          isFocusTrapDisabled || isFocusTrapDisabledByClick
            ? undefined
            : trapDecisionRef.current;
        returnFocusToTrigger(
          trigger,
          trapDecision ?? resolveReturnFocus(returnFocus, trigger)
        );
      });
      pendingReturnFocus.set(timeout, trigger);
    };
  }, [triggerRef]);

  return { onFocus, onBlur, trapReturnFocus, onFocusTrapDisabledByClick };
};
