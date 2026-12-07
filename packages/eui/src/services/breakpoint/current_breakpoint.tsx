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

/**
 * Returns the current breakpoint based on window width.
 * Typically only called by the top-level `EuiProvider` (to reduce the number
 * of window resize listeners on the page). Also conditionally called if a
 * nested `EuiThemeProvider` defines a `modify.breakpoint` override
 */
export const CurrentEuiBreakpointProvider: FunctionComponent<
  PropsWithChildren<{
    /**
     * When this provider has no container and a parent breakpoint is available,
     * reuse that breakpoint instead of adding a window resize listener.
     * @default false
     */
    reuseParentOnViewport?: boolean;
  }>
> = ({ children, reuseParentOnViewport = false }) => {
  // Obtain the breakpoints map from the EUI theme
  const {
    euiTheme: { breakpoint: breakpoints },
  } = useEuiTheme();
  const container = useContext(EuiBreakpointContainerContext);
  const parentBreakpoint = useContext(CurrentEuiBreakpointContext);
  const parentViewportBreakpoint = useContext(ViewportEuiBreakpointContext);
  const shouldReuseParent =
    reuseParentOnViewport &&
    container === null &&
    parentBreakpoint !== undefined;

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

  const [measuredBreakpoint, setCurrentBreakpoint] =
    useState<CurrentEuiBreakpoint>(() => {
      if (typeof window === 'undefined') {
        return undefined;
      }
      if (container) {
        return getBreakpoint(getContentInlineSize(container));
      }
      if (shouldReuseParent) {
        return parentBreakpoint;
      }
      return getBreakpoint(window.innerWidth);
    });

  useIsomorphicLayoutEffect(() => {
    if (container) {
      setCurrentBreakpoint(getBreakpoint(getContentInlineSize(container)));
      return observeInlineSize(container, (inlineSize) => {
        setCurrentBreakpoint(getBreakpoint(inlineSize));
      });
    }

    if (shouldReuseParent) {
      return;
    }

    setCurrentBreakpoint(getBreakpoint(window.innerWidth));
    const onWindowResize = throttle(() => {
      setCurrentBreakpoint(getBreakpoint(window.innerWidth));
    }, 50);

    window.addEventListener('resize', onWindowResize);

    return () => window.removeEventListener('resize', onWindowResize);
  }, [container, getBreakpoint, shouldReuseParent]);

  const currentBreakpoint = shouldReuseParent
    ? parentBreakpoint
    : measuredBreakpoint;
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
