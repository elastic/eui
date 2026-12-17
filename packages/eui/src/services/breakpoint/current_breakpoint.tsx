/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  createContext,
  useState,
  useEffect,
  useLayoutEffect,
  useMemo,
  useCallback,
  useContext,
  FunctionComponent,
  PropsWithChildren,
} from 'react';
import { keysOf } from '../../components/common';
import {
  _EuiThemeBreakpoint,
  _EuiThemeBreakpoints,
} from '../../global_styling/variables/breakpoint';
import { useEuiTheme } from '../theme/hooks';
import { throttle } from '../throttle';
import { sortMapByLargeToSmallValues } from './_sorting';
import {
  EuiBreakpointContainerContext,
  getContentInlineSize,
  observeInlineSize,
} from './breakpoint_container';

const useIsomorphicLayoutEffect =
  typeof document === 'undefined' ? useEffect : useLayoutEffect;

type CurrentEuiBreakpoint = _EuiThemeBreakpoint | undefined;

export const CurrentEuiBreakpointContext =
  createContext<CurrentEuiBreakpoint>(undefined);

export const ViewportEuiBreakpointContext =
  createContext<CurrentEuiBreakpoint>(undefined);

const BreakpointProviderInternal: FunctionComponent<
  PropsWithChildren<{ reuseParentViewport: boolean }>
> = ({ children, reuseParentViewport }) => {
  // Obtain the breakpoints map from the EUI theme
  const {
    euiTheme: { breakpoint: breakpoints },
  } = useEuiTheme();
  const container = useContext(EuiBreakpointContainerContext);
  const parentViewportBreakpoint = useContext(ViewportEuiBreakpointContext);
  // Reuse the ancestor viewport breakpoint to avoid extra window resize listeners
  // (assumes nested modify.breakpoint themes aren't reset to viewport mode inside a container).
  const shouldReuseParentViewport =
    reuseParentViewport &&
    container === null &&
    parentViewportBreakpoint !== undefined;

  // Ensure the breakpoints map is sorted from largest value to smallest
  const sortedBreakpoints: _EuiThemeBreakpoints = useMemo(
    () => sortMapByLargeToSmallValues(breakpoints),
    [breakpoints]
  );

  // Find the breakpoint (key) whose value is <= width starting with largest first
  const getBreakpoint = useCallback(
    (width: number) =>
      keysOf(sortedBreakpoints).find((key) => sortedBreakpoints[key] <= width),
    [sortedBreakpoints]
  );

  const measureCurrent = () => {
    if (typeof window === 'undefined' || shouldReuseParentViewport) {
      return undefined;
    }
    if (container) {
      return getBreakpoint(getContentInlineSize(container));
    }
    return getBreakpoint(window.innerWidth);
  };

  const [measured, setMeasured] = useState<{
    container: HTMLElement | null;
    getBreakpoint: typeof getBreakpoint;
    shouldReuseParentViewport: boolean;
    breakpoint: CurrentEuiBreakpoint;
  }>(() => ({
    container,
    getBreakpoint,
    shouldReuseParentViewport,
    breakpoint: measureCurrent(),
  }));

  if (
    measured.container !== container ||
    measured.getBreakpoint !== getBreakpoint ||
    measured.shouldReuseParentViewport !== shouldReuseParentViewport
  ) {
    setMeasured({
      container,
      getBreakpoint,
      shouldReuseParentViewport,
      breakpoint: measureCurrent(),
    });
  }

  useIsomorphicLayoutEffect(() => {
    if (container) {
      return observeInlineSize(container, (inlineSize) => {
        const next = getBreakpoint(inlineSize);
        setMeasured((prev) =>
          prev.breakpoint === next ? prev : { ...prev, breakpoint: next }
        );
      });
    }

    if (shouldReuseParentViewport) {
      return;
    }

    const onWindowResize = throttle(() => {
      const next = getBreakpoint(window.innerWidth);
      setMeasured((prev) =>
        prev.breakpoint === next ? prev : { ...prev, breakpoint: next }
      );
    }, 50);

    window.addEventListener('resize', onWindowResize);

    return () => window.removeEventListener('resize', onWindowResize);
  }, [container, getBreakpoint, shouldReuseParentViewport]);

  const currentBreakpoint = shouldReuseParentViewport
    ? parentViewportBreakpoint
    : measured.breakpoint;
  const viewportBreakpoint = container
    ? parentViewportBreakpoint
    : currentBreakpoint;
  return (
    <ViewportEuiBreakpointContext.Provider value={viewportBreakpoint}>
      <CurrentEuiBreakpointContext.Provider value={currentBreakpoint}>
        {children}
      </CurrentEuiBreakpointContext.Provider>
    </ViewportEuiBreakpointContext.Provider>
  );
};

/**
 * Returns the current breakpoint based on window width.
 * Typically only called by the top-level `EuiProvider` (to reduce the number
 * of window resize listeners on the page). Also conditionally called if a
 * nested `EuiThemeProvider` defines a `modify.breakpoint` override
 */
export const CurrentEuiBreakpointProvider: FunctionComponent<
  PropsWithChildren
> = ({ children }) => (
  <BreakpointProviderInternal reuseParentViewport={false}>
    {children}
  </BreakpointProviderInternal>
);

/**
 * Internal breakpoint provider for `EuiBreakpointContainer`, `EuiBreakpointScope`,
 * and portal scopes. Reuses the ancestor viewport breakpoint when unscoped so
 * nested scopes don't attach duplicate window resize listeners.
 */
export const ScopedEuiBreakpointProvider: FunctionComponent<
  PropsWithChildren
> = ({ children }) => (
  <BreakpointProviderInternal reuseParentViewport={true}>
    {children}
  </BreakpointProviderInternal>
);
