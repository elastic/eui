/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import { useContext } from 'react';
import { useIsWithinMinBreakpoint, useEuiTheme } from '../../services';
import { EuiBreakpointContainerContext } from '../../services/breakpoint';
import { ViewportEuiBreakpointContext } from '../../services/breakpoint/current_breakpoint';
import { EuiFlyoutProps } from './flyout';
import { usePropsWithComponentDefaults } from '../provider/component_defaults';
import { DEFAULT_PUSH_MIN_BREAKPOINT, DEFAULT_TYPE } from './const';
/**
 * Determines if a flyout should be rendered in a "pushed" state based on its
 * configuration and the current window or container size.
 */
export const useIsPushed = (
  props: Pick<EuiFlyoutProps, 'type' | 'pushMinBreakpoint'> & {
    containerWidth?: number;
  }
) => {
  const {
    type = DEFAULT_TYPE,
    pushMinBreakpoint = DEFAULT_PUSH_MIN_BREAKPOINT,
  } = usePropsWithComponentDefaults('EuiFlyout', props);

  const {
    euiTheme: { breakpoint: breakpoints },
  } = useEuiTheme();

  // Always called to satisfy React hook rules; used as fallback
  // when no container width is provided or the breakpoint key is
  // not present on the theme.
  const scopedIsLargeEnough = useIsWithinMinBreakpoint(pushMinBreakpoint);
  const breakpointContainer = useContext(EuiBreakpointContainerContext);
  const viewportBreakpoint = useContext(ViewportEuiBreakpointContext);

  const minWidth = breakpoints[pushMinBreakpoint];
  let isLargeEnoughToPush: boolean;
  if (props.containerWidth != null && minWidth != null) {
    isLargeEnoughToPush = props.containerWidth >= minWidth;
  } else if (
    breakpointContainer !== null &&
    viewportBreakpoint != null &&
    minWidth != null
  ) {
    isLargeEnoughToPush = breakpoints[viewportBreakpoint] >= minWidth;
  } else {
    isLargeEnoughToPush = scopedIsLargeEnough;
  }
  return type === 'push' && isLargeEnoughToPush;
};
