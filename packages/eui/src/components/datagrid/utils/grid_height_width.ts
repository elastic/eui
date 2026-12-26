/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  useCallback,
  useEffect,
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
  const measureHeight = useCallback(() => {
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
  }, [isFullScreen, unconstrainedHeight, wrapperRef]);
  // Before paint until the height is known, so the grid doesn't mount every
  // row at its unconstrained height. This sets the height at most once
  useLayoutEffect(() => {
    if (height === undefined) measureHeight();
  }, [measureHeight, height, rowCount, wrapperDimensions.height]);
  // Passive after that, like useVirtualizeContainerWidth: the height follows
  // the scroll bars, which can flip each other and loop in a layout effect
  useEffect(measureHeight, [measureHeight, rowCount, wrapperDimensions.height]);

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
  scrollBarHeight,
  hasHorizontalOverflow,
  innerGridRef,
}: {
  rowHeightUtils: RowHeightUtilsType;
  startRow: number;
  endRow: number;
  rowHeightsOptions?: EuiDataGridRowHeightsOptions;
  defaultRowHeight: number;
  headerRowHeight: number;
  footerRowHeight: number;
  scrollBarHeight: number;
  hasHorizontalOverflow: boolean;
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
      // Gated by the column widths, not only the DOM bar: the DOM bar also
      // depends on the vertical bar, which depends on this height, and the
      // two can flip each other forever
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

  const readScrollBarWidth = () => {
    const container = virtualizeContainerRef.current;
    if (container) {
      setScrollBarWidth(container.offsetWidth - container.clientWidth);
    }
  };
  // No dependencies on purpose: the scroll bar can toggle on any commit.
  // Passive on purpose: a horizontal scroll bar can flip the vertical one, and
  // in a layout effect that loop re-renders synchronously until React throws
  useEffect(readScrollBarWidth);

  // Derived from gridWidth rather than the container's clientWidth, so a grid
  // width change applies in the same render instead of after the effect
  return Math.max(0, gridWidth - scrollBarWidth);
};
