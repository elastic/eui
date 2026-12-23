/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  useLayoutEffect,
  useState,
  useContext,
  MutableRefObject,
  RefObject,
  useMemo,
} from 'react';
import { IS_JEST_ENVIRONMENT } from '../../../utils';
import { useUpdateEffect, useForceRender } from '../../../services';
import { useResizeObserver } from '../../observer/resize_observer';
import { EuiDataGridRowHeightsOptions } from '../data_grid_types';
import { RowHeightUtilsType } from './row_heights';
import { DataGridSortedContext } from './sorting';

export const useFinalGridDimensions = ({
  unconstrainedHeight,
  unconstrainedWidth,
  wrapperDimensions,
  wrapperRef,
  isFullScreen,
  rowCount,
}: {
  unconstrainedHeight: number;
  unconstrainedWidth: number;
  wrapperDimensions: { width: number; height: number };
  wrapperRef: MutableRefObject<HTMLDivElement | null>;
  isFullScreen: boolean;
  rowCount: number;
}) => {
  // Used if the grid needs to scroll
  const [height, setHeight] = useState<number | undefined>(undefined);
  const [width, setWidth] = useState<number | undefined>(undefined);
  // Tracking fullscreen height separately is necessary to correctly restore the grid back to non-fullscreen height
  const [fullScreenHeight, setFullScreenHeight] = useState(0);

  // Set the wrapper height on load, whenever the grid wrapper resizes, and whenever rowCount changes
  useLayoutEffect(() => {
    if (!wrapperRef.current) return;
    const wrapperHeight = wrapperRef.current.getBoundingClientRect().height;

    if (isFullScreen) {
      setFullScreenHeight(wrapperHeight);
    } else {
      // NOTE: Math.round() is necessary here to account for browser zoom level
      // Otherwise, both `wrapperHeight` and `unconstrainedHeight` can return values
      // that are slightly off by small decimal rounding, which are essentially
      // equivalent but causes the wrapper height to get set when it shouldn't
      if (Math.round(wrapperHeight) !== Math.round(unconstrainedHeight)) {
        setHeight(wrapperHeight);
      }
    }
  }, [
    rowCount,
    isFullScreen,
    wrapperDimensions.height,
    unconstrainedHeight,
    wrapperRef,
  ]);

  // Set the wrapper width on load and whenever the grid wrapper resizes
  useLayoutEffect(() => {
    if (!wrapperRef.current) return;
    const wrapperWidth = wrapperRef.current.getBoundingClientRect().width;

    if (wrapperWidth !== unconstrainedWidth) {
      setWidth(wrapperWidth);
    }
  }, [wrapperDimensions.width, unconstrainedWidth, wrapperRef]);

  const finalHeight = isFullScreen
    ? fullScreenHeight
    : height || unconstrainedHeight;
  const finalWidth = width || unconstrainedWidth;

  return IS_JEST_ENVIRONMENT
    ? {
        finalHeight: Number.MAX_SAFE_INTEGER,
        finalWidth: Number.MAX_SAFE_INTEGER,
      }
    : { finalHeight, finalWidth };
};

/**
 * Computes the unconstrained (total possible) height of a grid
 */
export const useUnconstrainedHeight = ({
  rowHeightUtils,
  startRow,
  endRow,
  rowHeightsOptions,
  defaultRowHeight,
  headerRowHeight,
  footerRowHeight,
  hasHorizontalOverflow,
  outerGridRef,
  innerGridRef,
}: {
  rowHeightUtils: RowHeightUtilsType;
  startRow: number;
  endRow: number;
  rowHeightsOptions?: EuiDataGridRowHeightsOptions;
  defaultRowHeight: number;
  headerRowHeight: number;
  footerRowHeight: number;
  hasHorizontalOverflow: boolean;
  outerGridRef: React.MutableRefObject<HTMLDivElement | null>;
  innerGridRef: React.MutableRefObject<HTMLDivElement | null>;
}) => {
  const { getCorrectRowIndex } = useContext(DataGridSortedContext);
  // watch the inner element for a change to its width
  // which may cause the horizontal scrollbar to be added or removed
  const { width: innerWidth } = useResizeObserver(
    innerGridRef.current,
    'width'
  );
  const forceRender = useForceRender();
  useUpdateEffect(forceRender, [innerWidth]);

  // Whether the horizontal scroll bar shows is decided from the column
  // widths, not read from the DOM: the DOM bar also depends on the vertical
  // bar, which depends on this height, and the two can flip each other forever
  const scrollBarHeight = useScrollBarThickness(
    outerGridRef,
    hasHorizontalOverflow
  );

  return useMemo(() => {
    let knownHeight = 0; // tracks the pixel height of rows we know the size of
    let knownRowCount = 0; // how many rows we know the size of
    for (let i = startRow; i < endRow; i++) {
      const correctRowIndex = getCorrectRowIndex(i); // map visible row to logical row

      // lookup the height configuration of this row
      const rowHeightOption = rowHeightUtils.getRowHeightOption(
        correctRowIndex,
        rowHeightsOptions
      );

      if (rowHeightOption && rowHeightOption !== 'auto') {
        // this row's height is known
        knownRowCount++;
        knownHeight += rowHeightUtils.getCalculatedHeight(
          rowHeightOption,
          defaultRowHeight,
          correctRowIndex,
          rowHeightsOptions
        );
      }
    }

    // how many rows to provide space for on the screen
    const rowCountToAffordFor = endRow - startRow;

    const unconstrainedHeight =
      defaultRowHeight * (rowCountToAffordFor - knownRowCount) + // guess how much space is required for unknown rows
      knownHeight + // computed pixel height of the known rows
      headerRowHeight + // account for header
      footerRowHeight + // account for footer
      (hasHorizontalOverflow ? scrollBarHeight : 0); // account for horizontal scrollbar

    return unconstrainedHeight;
  }, [
    defaultRowHeight,
    endRow,
    footerRowHeight,
    headerRowHeight,
    startRow,
    getCorrectRowIndex,
    rowHeightUtils,
    rowHeightsOptions,
    hasHorizontalOverflow,
    scrollBarHeight,
  ]);
};

/**
 * Measures the horizontal scroll bar's thickness once, the first time it is
 * needed, by forcing the bar on. 0 with overlay scroll bars
 */
const useScrollBarThickness = (
  outerGridRef: MutableRefObject<HTMLDivElement | null>,
  isNeeded: boolean
) => {
  const [thickness, setThickness] = useState<number | undefined>(undefined);
  useLayoutEffect(() => {
    const outerGrid = outerGridRef.current;
    // A hidden grid (e.g. in a `display: none` tab) would measure 0 for good
    if (!isNeeded || thickness !== undefined || !outerGrid?.offsetHeight) {
      return;
    }
    // Forced on because the bar may not show yet: this runs before the grid
    // gets its new, narrower width
    const { overflowX } = outerGrid.style;
    outerGrid.style.overflowX = 'scroll';
    setThickness(outerGrid.offsetHeight - outerGrid.clientHeight);
    outerGrid.style.overflowX = overflowX;
    // No dependencies: the grid element may mount after the first commit
  });
  return thickness ?? 0;
};

/**
 * Returns the width of the cell container minus the scroll bar width.
 *
 * There is no browser event for the scroll bar appearing or disappearing,
 * so its width is read after every commit of the grid body (which re-renders
 * on container resizes, grid width changes and row height changes)
 * @param virtualizeContainerRef ref to the outer element of the virtualized grid
 * @param gridWidth the width of the wrapper element containing the data grid
 */
export const useVirtualizeContainerWidth = (
  virtualizeContainerRef: RefObject<HTMLDivElement | null>,
  gridWidth: number
) => {
  const [scrollBarWidth, setScrollBarWidth] = useState(0);
  useResizeObserver(virtualizeContainerRef.current);

  // No dependencies on purpose: the scroll bar can toggle on any commit
  useLayoutEffect(() => {
    const container = virtualizeContainerRef.current;
    if (container) {
      setScrollBarWidth(container.offsetWidth - container.clientWidth);
    }
  });

  // Derived from gridWidth rather than the container's clientWidth, so a grid
  // width change applies in the same render instead of after the effect
  return Math.max(0, gridWidth - scrollBarWidth);
};
