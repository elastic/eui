/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  forwardRef,
} from 'react';
import { css } from '@emotion/react';
import { flushSync } from 'react-dom';
import {
  useCombinedRefs,
  useEuiMemoizedStyles,
  useLatest,
} from '../../../services';
import { useEuiI18n } from '../../i18n';
import { useResizeObserver } from '../../observer/resize_observer';
import {
  EuiFlyoutComponent,
  EuiFlyoutComponentProps,
} from '../flyout.component';
import { EuiFlyoutMenuProps } from '../flyout_menu';
import { EuiFlyoutMenuContext } from '../flyout_menu_context';
import type {
  EuiFlyoutCloseEvent,
  EuiFlyoutCloseMeta,
  EuiFlyoutCloseReason,
} from '../types';
import { useFlyoutActivityStage } from './activity_stage';
import {
  LAYOUT_MODE_SIDE_BY_SIDE,
  LEVEL_CHILD,
  LEVEL_MAIN,
  PROPERTY_FLYOUT,
  PROPERTY_LAYOUT_MODE,
  PROPERTY_LEVEL,
} from './const';
import { EuiFlyoutIsManagedProvider } from './context';
import { euiManagedFlyoutStyles } from './flyout_managed.styles';
import {
  useFlyoutManager as _useFlyoutManager,
  useFlyoutId,
  useFlyoutPagination,
} from './hooks';
import { isFlyoutInCurrentSession, useIsFlyoutRegistered } from './selectors';
import { getFlyoutManagerStore } from './store';
import type { EuiFlyoutLevel } from './types';
import {
  createValidationErrorMessage,
  isNamedSize,
  validateManagedFlyoutSize,
  validateSizeCombination,
} from './validation';

/**
 * Props for `EuiManagedFlyout`, the internal persistent flyout used by
 * the manager. Extends base flyout props and requires a `level` to
 * distinguish `main` vs `child` behavior.
 */
export interface EuiManagedFlyoutProps extends EuiFlyoutComponentProps {
  level: EuiFlyoutLevel;
  historyKey?: symbol;
  flyoutMenuProps?: Omit<EuiFlyoutMenuProps, 'historyItems' | 'showBackButton'>;
  onActive?: () => void;
}

const useFlyoutManager = () => {
  const context = _useFlyoutManager();
  if (!context) {
    throw new Error('EuiManagedFlyout must be used within an EuiFlyoutManager');
  }
  return context;
};

/**
 * Persistent managed flyout rendered inside the provider. Handles:
 * - registration/unregistration with the manager
 * - size validation and parent/child size compatibility
 * - width tracking for responsive layouts
 * - lifecycle stage transitions and data attributes for styling
 */
export const EuiManagedFlyout = forwardRef<HTMLElement, EuiManagedFlyoutProps>(
  (
    {
      id,
      onClose: onCloseProp,
      onActive: onActiveProp,
      level,
      size: sizeProp,
      minWidth,
      resizable,
      historyKey,
      css: customCss,
      flyoutMenuProps: _flyoutMenuProps,
      ...props
    },
    ref
  ) => {
    const flyoutId = useFlyoutId(id);
    const [flyoutRef, setFlyoutRef] = useState<HTMLElement | null>(null);

    const refs = useMemo(() => [setFlyoutRef, ref], [ref]);
    const combinedRef = useCombinedRefs(refs);

    const {
      addFlyout,
      closeFlyout,
      closeAllFlyouts,
      setFlyoutWidth,
      setFlyoutResizable,
      setTitle,
      goBack,
      historyItems: _historyItems,
      state: managerState,
    } = useFlyoutManager();

    const managerSessions = managerState?.sessions;
    const currentSession = managerSessions
      ? managerSessions[managerSessions.length - 1] ?? null
      : null;
    const layoutMode = managerState?.layoutMode ?? LAYOUT_MODE_SIDE_BY_SIDE;
    const isActive =
      !!managerState && isFlyoutInCurrentSession(managerState, flyoutId);

    // Derive parentFlyout and parentSize from single state read
    const parentFlyoutId = currentSession?.mainFlyoutId;
    const parentFlyout = parentFlyoutId
      ? managerState?.flyouts.find((f) => f.flyoutId === parentFlyoutId) ?? null
      : null;

    // parentSize: the size of the parent (main) flyout for a child flyout
    const session =
      managerState?.sessions.find(
        (s) => s.mainFlyoutId === flyoutId || s.childFlyoutId === flyoutId
      ) ?? null;
    const parentSize = session?.mainFlyoutId
      ? managerState?.flyouts.find((f) => f.flyoutId === session.mainFlyoutId)
          ?.size
      : undefined;

    // Animate opening only for the first main flyout (sole session) or first child (no prior child in session).
    const shouldAnimateOpening =
      level === LEVEL_MAIN
        ? (managerSessions?.length ?? 0) <= 1 &&
          currentSession?.mainFlyoutId === flyoutId
        : (session?.childHistory?.length ?? 0) === 0;

    const styles = useEuiMemoizedStyles(euiManagedFlyoutStyles);

    // Set default size based on level: main defaults to 'm', child defaults to 's'
    const size = sizeProp ?? (level === LEVEL_CHILD ? 's' : 'm');

    // Validate size
    const sizeTypeError = validateManagedFlyoutSize(size, flyoutId, level);
    if (sizeTypeError) {
      throw new Error(createValidationErrorMessage(sizeTypeError));
    }

    // For child flyouts, validate parent-child combinations
    if (
      level === LEVEL_CHILD &&
      parentSize &&
      isNamedSize(size) &&
      isNamedSize(parentSize)
    ) {
      const combinationError = validateSizeCombination(parentSize, size);
      if (combinationError) {
        combinationError.flyoutId = flyoutId;
        combinationError.parentFlyoutId = parentFlyout?.flyoutId;
        combinationError.level = level;
        throw new Error(createValidationErrorMessage(combinationError));
      }
    }

    const defaultTitle = useEuiI18n(
      'euiFlyoutManaged.defaultTitle',
      'Unknown Flyout'
    );

    // Set title from flyoutMenuProps or aria-label
    // TODO: allow aria-labelledby references to be used
    let title = _flyoutMenuProps?.title || props['aria-label'];
    if (
      process.env.NODE_ENV === 'development' &&
      level === LEVEL_MAIN &&
      !title
    ) {
      console.warn(
        `Managed flyout "${flyoutId}" requires a title, which can be provided through 'flyoutMenuProps.title' or 'aria-label'. Using default title: "${defaultTitle}"`
      );
      title = defaultTitle;
    }

    const flyoutExistsInManager = useIsFlyoutRegistered(flyoutId);

    // Stabilize the onClose callback
    const onCloseCallbackRef = useRef<
      ((e?: EuiFlyoutCloseEvent, meta?: EuiFlyoutCloseMeta) => void) | undefined
    >();
    onCloseCallbackRef.current = (e, meta) => {
      if (onCloseProp) {
        const event = e || new MouseEvent('click');
        onCloseProp(event, meta);
      }
    };

    // Stabilize the onActive callback
    const onActiveCallbackRef = useRef<(() => void) | undefined>();
    onActiveCallbackRef.current = onActiveProp;

    // Track if flyout was ever registered to avoid false positives on initial mount
    const wasRegisteredRef = useRef(false);

    // Track flyoutExistsInManager in a ref to avoid dependency loop
    // The cleanup function needs the current value but shouldn't cause re-runs
    const flyoutExistsInManagerRef = useRef(flyoutExistsInManager);

    // Update ref when flyoutExistsInManager changes
    useEffect(() => {
      flyoutExistsInManagerRef.current = flyoutExistsInManager;
    }, [flyoutExistsInManager]);

    // A main flyout's close button closes its whole history group. Every other
    // close removes only this flyout's session. `closeAllFlyouts` targets the
    // current session, so a backgrounded main removes only its own session.
    const closeOwnFlyouts = useCallback(
      (reason?: EuiFlyoutCloseReason) => {
        if (level !== LEVEL_MAIN || reason !== 'close-button') {
          closeFlyout(flyoutId);
          return;
        }
        const { sessions } = getFlyoutManagerStore().getState();
        const ownSession = sessions.find(
          (session) => session.mainFlyoutId === flyoutId
        );
        const isBackgroundedMain =
          ownSession != null && ownSession !== sessions[sessions.length - 1];
        if (isBackgroundedMain) {
          closeFlyout(flyoutId);
        } else {
          closeAllFlyouts();
        }
      },
      [level, flyoutId, closeFlyout, closeAllFlyouts]
    );

    // Toggling `resizable` must not re-register the flyout, because that closes
    // its session, so registration reads it from a ref and the effect below
    // keeps the manager up to date
    const resizableRef = useLatest(resizable);

    // The same applies to the title and icon, which `setTitle` keeps up to date
    const titleRef = useLatest(title);
    const iconTypeRef = useLatest(_flyoutMenuProps?.iconType);

    // Register with flyout manager context when open, remove when closed
    // Using useLayoutEffect to run synchronously before DOM updates
    useLayoutEffect(() => {
      addFlyout(
        flyoutId,
        titleRef.current!,
        level,
        size as string,
        level === LEVEL_MAIN ? historyKey : undefined,
        iconTypeRef.current ?? undefined,
        typeof minWidth === 'number' ? minWidth : undefined,
        !!resizableRef.current
      );

      return () => {
        const store = getFlyoutManagerStore();
        const stillInStore = store
          .getState()
          .flyouts.some((f) => f.flyoutId === flyoutId);

        if (stillInStore) {
          // Normal cleanup (deps changed or explicit close via isOpen=false)
          closeOwnFlyouts();
        } else if (wasRegisteredRef.current) {
          // Removed externally while mounted: forward the store-stamped reason
          // (e.g. `navigation-back` from goBack), defaulting to cascade.
          onCloseCallbackRef.current?.(
            new MouseEvent('navigation'),
            store.consumeCloseMeta(flyoutId) ?? { reason: 'navigation-cascade' }
          );
        }
        wasRegisteredRef.current = false;
      };
    }, [
      flyoutId,
      level,
      size,
      minWidth,
      historyKey,
      addFlyout,
      closeOwnFlyouts,
      resizableRef,
      titleRef,
      iconTypeRef,
    ]);

    useLayoutEffect(() => {
      // A child flyout may have no title, and history entries require one
      if (title === undefined) {
        return;
      }
      setTitle(flyoutId, title, _flyoutMenuProps?.iconType);
    }, [flyoutId, title, _flyoutMenuProps?.iconType, setTitle]);

    useLayoutEffect(() => {
      setFlyoutResizable(flyoutId, !!resizable);
    }, [flyoutId, resizable, setFlyoutResizable]);

    // Detect when flyout has been removed from manager state (e.g., via Back button)
    // and trigger onClose callback to notify the parent component
    useEffect(() => {
      if (flyoutExistsInManager) {
        wasRegisteredRef.current = true;
      }

      // If flyout was previously registered, is marked as open, but no longer
      // exists in manager state, it was removed externally while still mounted.
      // Forward the store-stamped reason (e.g. `navigation-back` from goBack);
      // any other removal (e.g. a closeAllFlyouts cascade reaching a backgrounded
      // flyout) defaults to `navigation-cascade`.
      if (wasRegisteredRef.current && !flyoutExistsInManager) {
        onCloseCallbackRef.current?.(
          new MouseEvent('navigation'),
          getFlyoutManagerStore().consumeCloseMeta(flyoutId) ?? {
            reason: 'navigation-cascade',
          }
        );
        wasRegisteredRef.current = false; // Reset to avoid repeated calls
      }
    }, [flyoutExistsInManager, flyoutId]);

    // Monitor current session changes and fire onActive callback when this flyout becomes active
    // Depends on the IDs, not the session object, because updates such as a
    // new title replace the session without changing which flyout is active.
    // A main flyout depends on the child ID too, so it fires again when its
    // child opens, changes or closes.
    const currentMainFlyoutId = currentSession?.mainFlyoutId;
    const currentChildFlyoutId = currentSession?.childFlyoutId;
    useEffect(() => {
      if (!onActiveCallbackRef.current || !currentMainFlyoutId) {
        return;
      }

      // Make sure callback is only fired for the flyout that changed
      const mainChanged =
        level === LEVEL_MAIN && currentMainFlyoutId === flyoutId;
      const childChanged =
        level === LEVEL_CHILD && currentChildFlyoutId === flyoutId;

      if (mainChanged || childChanged) {
        onActiveCallbackRef.current();
      }
    }, [currentMainFlyoutId, currentChildFlyoutId, flyoutId, level]);

    // Track width changes for flyouts
    const { width } = useResizeObserver(isActive ? flyoutRef : null, 'width');

    // Pass the stabilized onClose callback to the flyout menu context
    const onClose = (e?: EuiFlyoutCloseEvent, meta?: EuiFlyoutCloseMeta) => {
      // Clear before flushSync so that effects flushed synchronously inside it
      // (the navigation-back detector) see wasRegisteredRef = false and do not
      // misidentify this user-initiated close as a Back-button navigation.
      wasRegisteredRef.current = false;

      // CRITICAL: Update manager state FIRST before allowing React to unmount
      // This prevents race conditions during portal → inline DOM transitions
      // and ensures cascade close logic runs before DOM cleanup begins
      // Using flushSync to force synchronous state update completion
      flushSync(() => {
        closeOwnFlyouts(meta?.reason);
      });

      if (onCloseCallbackRef.current) {
        const event = e || new MouseEvent('click');
        onCloseCallbackRef.current(event, meta);
      }
    };

    // Update width in manager state when it changes. Maximize and restore
    // write the new width before paint (see `EuiFlyoutComponent`), so this
    // only runs on measurements, never on the toggle itself.
    useEffect(() => {
      if (isActive && width) {
        setFlyoutWidth(flyoutId, width);
      }
    }, [flyoutId, level, isActive, width, setFlyoutWidth]);

    const { activityStage, onAnimationEnd } = useFlyoutActivityStage({
      flyoutId,
      level,
      shouldAnimate: false,
    });

    // Note: history controls are only relevant for main flyouts
    const historyItems = useMemo(() => {
      const result = level === LEVEL_MAIN ? _historyItems : undefined;
      return result;
    }, [level, _historyItems]);

    const backButtonProps = useMemo(() => {
      return level === LEVEL_MAIN ? { onClick: goBack } : undefined;
    }, [level, goBack]);

    const showBackButton = historyItems ? historyItems.length > 0 : false;

    // When the store has a defined pagination value it takes precedence; the
    // prop acts as a fallback for callers that don't use the cross-root store.
    // Using both simultaneously is not supported and will log a warning in dev.
    const storePagination = useFlyoutPagination(flyoutId);
    const propPagination = _flyoutMenuProps?.pagination;

    if (
      process.env.NODE_ENV === 'development' &&
      storePagination != null &&
      propPagination != null
    ) {
      console.warn(
        `flyout-pagination-dual-source-${flyoutId}`,
        `[EuiFlyoutManager] flyout "${flyoutId}" has pagination set both via the store (setPagination) ` +
          'and via flyoutMenuProps.pagination. The store value will be used. Remove one source to avoid confusion.'
      );
    }

    const pagination = storePagination ?? propPagination;
    const showPaginationControls = pagination != null && pagination.total >= 1;

    const flyoutMenuProps = {
      ..._flyoutMenuProps,
      historyItems: showPaginationControls ? [] : historyItems,
      showBackButton: showPaginationControls ? false : showBackButton,
      backButtonProps,
      title,
      pagination,
    };

    return (
      <EuiFlyoutIsManagedProvider isManaged={true}>
        <EuiFlyoutMenuContext.Provider value={{ onClose }}>
          <EuiFlyoutComponent
            id={flyoutId}
            ref={combinedRef}
            css={[
              styles.managedFlyout,
              customCss,
              styles.stage(activityStage, props.side, level),
              // Suppress EuiFlyout's built-in opening animation for non-initial flyouts.
              !shouldAnimateOpening &&
                css`
                  animation-duration: 0s !important;
                `,
            ]}
            {...{
              ...props,
              onClose,
              size,
              minWidth,
              resizable,
              flyoutMenuProps,
              onAnimationEnd,
              [PROPERTY_FLYOUT]: true,
              [PROPERTY_LAYOUT_MODE]: layoutMode,
              [PROPERTY_LEVEL]: level,
            }}
          />
        </EuiFlyoutMenuContext.Provider>
      </EuiFlyoutIsManagedProvider>
    );
  }
);

EuiManagedFlyout.displayName = 'EuiManagedFlyout';
