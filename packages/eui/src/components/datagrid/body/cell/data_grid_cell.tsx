/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import classNames from 'classnames';
import React, {
  ContextType,
  FunctionComponent,
  JSXElementConstructor,
  KeyboardEvent,
  memo,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  forwardRef,
  ReactElement,
  HTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';

import { IS_JEST_ENVIRONMENT } from '../../../../utils';
import {
  keys,
  tabularCopyMarkers,
  useEuiMemoizedStyles,
} from '../../../../services';
import { EuiScreenReaderOnly } from '../../../accessibility';
import { useEuiI18n } from '../../../i18n';
import { EuiTextBlockTruncate } from '../../../text_truncate';
import { hasResizeObserver } from '../../../observer/resize_observer/resize_observer';

import { DataGridFocusContext } from '../../utils/focus';
import { RowHeightVirtualizationUtils } from '../../utils/row_heights';
import {
  EuiDataGridCellProps,
  EuiDataGridSetCellProps,
  EuiDataGridCellValueElementProps,
  EuiDataGridCellValueProps,
  EuiDataGridCellPopoverElementProps,
  EuiDataGridRowHeightOption,
} from '../../data_grid_types';
import {
  EuiDataGridCellActions,
  EuiDataGridCellPopoverActions,
} from './data_grid_cell_actions';
import { DefaultCellPopover } from './data_grid_cell_popover';
import { HandleInteractiveChildren } from './focus_utils';
import { euiDataGridRowCellStyles } from './data_grid_cell.styles';

const EuiDataGridCellContent: FunctionComponent<
  EuiDataGridCellValueProps & {
    setCellProps: EuiDataGridCellValueElementProps['setCellProps'];
    setCellContentsRef: (ref: HTMLDivElement | null) => void;
    isExpanded: boolean;
    isControlColumn: boolean;
    rowHeight?: EuiDataGridRowHeightOption;
  }
> = memo(
  ({
    renderCellValue,
    cellContext,
    column,
    setCellContentsRef,
    rowIndex,
    colIndex,
    rowHeightsOptions,
    rowHeightUtils,
    isControlColumn,
    ...rest
  }) => {
    // React is more permissive than the TS types indicate
    const CellElement =
      renderCellValue as JSXElementConstructor<EuiDataGridCellValueElementProps>;

    // Cell height type
    const rowHeight = rowHeightUtils?.getRowHeightOption(
      rowIndex,
      rowHeightsOptions
    );
    const cellHeightType = useMemo(() => {
      return rowHeightUtils?.isAutoBelowLineCount(rowHeightsOptions, rowHeight)
        ? 'autoBelowLineCount'
        : rowHeightUtils?.getHeightType(rowHeight) || 'default';
    }, [rowHeightUtils, rowHeight, rowHeightsOptions]);

    // Classes and styles
    const classes = useMemo(
      () =>
        classNames(
          'euiDataGridRowCell__content',
          `euiDataGridRowCell__content--${cellHeightType}Height`,
          !isControlColumn && {
            'eui-textBreakWord': cellHeightType !== 'default',
            'eui-textTruncate': cellHeightType === 'default',
          }
        ),
      [cellHeightType, isControlColumn]
    );

    const styles = useEuiMemoizedStyles(euiDataGridRowCellStyles);
    const cssStyles = [
      styles.content.euiDataGridRowCell__content,
      ...(isControlColumn
        ? [styles.content.controlColumn, styles.content.autoHeight]
        : [
            // Regular data cells should always inherit height from the row wrapper,
            // except for auto height
            cellHeightType === 'auto' || cellHeightType === 'autoBelowLineCount'
              ? styles.content.autoHeight
              : styles.content.defaultHeight,
          ]),
    ];

    return (
      <RenderTruncatedCellContent
        hasLineCountTruncation={
          (cellHeightType === 'lineCount' ||
            cellHeightType === 'autoBelowLineCount') &&
          !isControlColumn
        }
        rowHeight={rowHeight}
      >
        <div
          ref={setCellContentsRef}
          data-datagrid-cellcontent
          className={classes}
          css={cssStyles}
        >
          <CellElement
            isDetails={false}
            data-test-subj="cell-content"
            rowIndex={rowIndex}
            colIndex={colIndex}
            schema={column?.schema || rest.columnType}
            {...cellContext}
            {...rest}
          />
        </div>
      </RenderTruncatedCellContent>
    );
  }
);
EuiDataGridCellContent.displayName = 'EuiDataGridCellContent';

const areCellPropsEqual = (
  prevProps: EuiDataGridCellProps,
  nextProps: EuiDataGridCellProps
): boolean => {
  if (nextProps.rowIndex !== prevProps.rowIndex) return false;
  if (nextProps.visibleRowIndex !== prevProps.visibleRowIndex) return false;
  if (nextProps.colIndex !== prevProps.colIndex) return false;
  if (nextProps.columnId !== prevProps.columnId) return false;
  if (nextProps.columnType !== prevProps.columnType) return false;
  if (nextProps.column !== prevProps.column) return false;
  if (nextProps.isExpandable !== prevProps.isExpandable) return false;
  if (nextProps.isLastCopyColumn !== prevProps.isLastCopyColumn) return false;
  if (nextProps.pagination?.pageIndex !== prevProps.pagination?.pageIndex)
    return false;
  if (nextProps.pagination?.pageSize !== prevProps.pagination?.pageSize)
    return false;
  if (nextProps.width !== prevProps.width) return false;
  if (nextProps.rowHeightsOptions !== prevProps.rowHeightsOptions) return false;
  if (nextProps.gridStyles?.fontSize !== prevProps.gridStyles?.fontSize)
    return false;
  if (nextProps.gridStyles?.cellPadding !== prevProps.gridStyles?.cellPadding)
    return false;
  if (nextProps.renderCellValue !== prevProps.renderCellValue) return false;
  if (nextProps.renderCellPopover !== prevProps.renderCellPopover) return false;
  if (nextProps.interactiveCellId !== prevProps.interactiveCellId) return false;
  if (
    nextProps.popoverContext.popoverIsOpen !==
      prevProps.popoverContext.popoverIsOpen ||
    nextProps.popoverContext.cellLocation !==
      prevProps.popoverContext.cellLocation
  )
    return false;

  // respond to adjusted position & dimensions
  if (nextProps.style) {
    if (!prevProps.style) return false;
    if (nextProps.style.top !== prevProps.style.top) return false;
    if (nextProps.style.left !== prevProps.style.left) return false;
    if (nextProps.style.height !== prevProps.style.height) return false;
    if (nextProps.style.width !== prevProps.style.width) return false;
  }

  if (nextProps.cellContext !== prevProps.cellContext) return false;

  return true;
};

const getIsExpandable = (
  props: EuiDataGridCellProps,
  cellProps: EuiDataGridSetCellProps
) => {
  // A cell must always show an expansion popover if it has cell actions,
  // otherwise keyboard and screen reader users have no way of accessing them
  if (props.column?.cellActions?.length) return true;

  // props.isExpandable inherits from column.isExpandable
  // cellProps allows consuming applications to override isExpandable on a per-cell basis
  return cellProps.isExpandable ?? props.isExpandable;
};

const getIsPopoverOpen = (
  props: EuiDataGridCellProps,
  cellProps: EuiDataGridSetCellProps
) => {
  const { popoverIsOpen, cellLocation } = props.popoverContext;

  return (
    getIsExpandable(props, cellProps) &&
    popoverIsOpen &&
    cellLocation.colIndex === props.colIndex &&
    cellLocation.rowIndex === props.visibleRowIndex
  );
};

const getIsFocusedCell = (
  props: EuiDataGridCellProps,
  focusContext: ContextType<typeof DataGridFocusContext>
) =>
  focusContext.focusedCell?.[0] === props.colIndex &&
  focusContext.focusedCell?.[1] === props.visibleRowIndex;

const EuiDataGridCellComponent: FunctionComponent<EuiDataGridCellProps> = (
  props
) => {
  const focusContext = useContext(DataGridFocusContext);

  const [cellProps, setCellProps] = useState<EuiDataGridSetCellProps>({});
  // A new object on every focus update, so focus is taken even when the
  // provider sets `false` then `true` on the same cell in one batch
  const [focusState, setFocusState] = useState({
    isFocused: false,
    preventScroll: false,
  });
  const isFocused = focusState.isFocused;
  const [isHovered, setIsHovered] = useState(false);

  const cellRef = useRef<HTMLDivElement | null>(null);
  const popoverAnchorRef = useRef<HTMLDivElement | null>(null);
  const cellContentsRef = useRef<HTMLDivElement | null>(null);
  const contentObserverRef = useRef<ResizeObserver | null>(null);

  // The focus subscription, ResizeObserver and unmount cleanup are created
  // once, so they read the latest values from here instead of a closure
  const latestRef = useRef({ props, focusContext, cellProps });
  latestRef.current = { props, focusContext, cellProps };

  const updateCellFocusContext = useCallback(() => {
    const { props, focusContext } = latestRef.current;
    focusContext.setFocusedCell([props.colIndex, props.visibleRowIndex]);
  }, []);

  const onFocusUpdate = useCallback(
    (isFocused: boolean, preventScroll = false) => {
      setFocusState({ isFocused, preventScroll });
    },
    []
  );

  useLayoutEffect(() => {
    if (!focusState.isFocused) return;
    const cell = cellRef.current;
    // Only focus the cell if not already focused on something in the cell
    if (cell && !cell.contains(document.activeElement)) {
      cell.focus({ preventScroll: focusState.preventScroll });
    }
  }, [focusState]);

  const recalculateAutoHeight = useCallback(() => {
    const {
      rowHeightUtils,
      rowHeightsOptions,
      rowIndex,
      columnId,
      visibleRowIndex,
    } = latestRef.current.props;
    if (
      cellContentsRef.current &&
      rowHeightUtils &&
      rowHeightUtils.isAutoHeight(rowIndex, rowHeightsOptions)
    ) {
      const rowHeight = cellContentsRef.current.offsetHeight;
      rowHeightUtils.setRowHeight(
        rowIndex,
        columnId,
        rowHeight,
        visibleRowIndex
      );
    }
  }, []);

  const recalculateLineHeight = useCallback(() => {
    const {
      setRowHeight,
      rowHeightUtils,
      rowHeightsOptions,
      rowIndex,
      columnId,
      visibleRowIndex,
    } = latestRef.current.props;
    if (!setRowHeight) return; // setRowHeight is only passed by data_grid_body into one cell per row
    if (!cellContentsRef.current) return;

    const rowHeightOption = rowHeightUtils?.getRowHeightOption(
      rowIndex,
      rowHeightsOptions
    );
    if (
      rowHeightUtils?.isAutoBelowLineCount(rowHeightsOptions, rowHeightOption)
    ) {
      return; // Using auto height instead
    }

    const isSingleLine = rowHeightOption == null; // Undefined rowHeightsOptions default to a single line
    const lineCount = isSingleLine
      ? 1
      : rowHeightUtils?.getLineCount(rowHeightOption);

    if (lineCount) {
      const shouldUseHeightsCache = rowHeightUtils?.isRowHeightOverride(
        rowIndex,
        rowHeightsOptions
      );

      const height = rowHeightUtils!.calculateHeightForLineCount(
        cellContentsRef.current,
        lineCount
      );

      if (shouldUseHeightsCache) {
        rowHeightUtils?.setRowHeight(
          rowIndex,
          columnId,
          height,
          visibleRowIndex
        );
      } else {
        setRowHeight(height);
      }
    }
  }, []);

  const handleCellPopover = useCallback(() => {
    const { props, cellProps } = latestRef.current;
    if (!getIsPopoverOpen(props, cellProps)) return;

    const {
      popoverContext: {
        setPopoverAnchor,
        setPopoverAnchorPosition,
        setPopoverContent,
        setCellPopoverProps,
      },
      renderCellPopover,
      renderCellValue,
      cellContext,
      rowIndex,
      colIndex,
      column,
      columnId,
      columnType,
    } = props;

    // Set popover anchor
    setPopoverAnchor(popoverAnchorRef.current!);
    // TODO: Potentially switch to `topLeft` based on occlusion with sticky header
    // @see https://github.com/elastic/eui/issues/7828
    setPopoverAnchorPosition('downLeft');

    // Set popover contents with cell content
    const PopoverElement = (renderCellPopover ||
      DefaultCellPopover) as JSXElementConstructor<EuiDataGridCellPopoverElementProps>;
    const CellElement =
      renderCellValue as JSXElementConstructor<EuiDataGridCellValueElementProps>;
    const sharedProps = {
      rowIndex,
      colIndex,
      columnId,
      schema: column?.schema || columnType,
    };
    setPopoverContent(
      <PopoverElement
        {...sharedProps}
        cellContentsElement={cellContentsRef.current!}
        cellActions={
          <EuiDataGridCellPopoverActions {...sharedProps} column={column} />
        }
        DefaultCellPopover={DefaultCellPopover}
        setCellPopoverProps={setCellPopoverProps}
      >
        <CellElement
          {...cellContext}
          {...sharedProps}
          setCellProps={setCellProps}
          isExpandable={true}
          isExpanded={true}
          isDetails={true}
        />
      </PopoverElement>
    );
  }, []);

  useLayoutEffect(() => {
    const unsubscribeCell = focusContext.onFocusUpdate(
      [props.colIndex, props.visibleRowIndex],
      onFocusUpdate
    );

    // Account for virtualization - when a cell unmounts when scrolled out of view
    // and then remounts when scrolled back into view, it should retain focus state
    if (getIsFocusedCell(props, focusContext)) {
      // preventScroll stops the cell from hijacking the user's scroll when it re-mounts on scroll
      onFocusUpdate(true, true);
      focusContext.setIsFocusedCellInView(true);
    }

    // Check if popover should be open on mount (typically only occurs if
    // openCellPopover() is manually called on a location that's out of view)
    handleCellPopover();

    return () => {
      unsubscribeCell?.();

      const { props, focusContext, cellProps } = latestRef.current;
      if (getIsFocusedCell(props, focusContext)) {
        focusContext.setIsFocusedCellInView(false);
      }
      if (getIsPopoverOpen(props, cellProps)) {
        props.popoverContext.closeCellPopover();
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const prevPropsRef = useRef(props);
  const hasMountedRef = useRef(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useLayoutEffect(() => {
    const prevProps = prevPropsRef.current;
    prevPropsRef.current = props;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    recalculateAutoHeight();

    if (
      props.rowHeightsOptions?.defaultHeight !==
        prevProps.rowHeightsOptions?.defaultHeight ||
      props.rowHeightsOptions?.rowHeights?.[props.rowIndex] !==
        prevProps.rowHeightsOptions?.rowHeights?.[prevProps.rowIndex] ||
      props.rowHeightsOptions?.lineHeight !==
        prevProps.rowHeightsOptions?.lineHeight ||
      props.gridStyles?.fontSize !== prevProps.gridStyles?.fontSize ||
      props.gridStyles?.cellPadding !== prevProps.gridStyles?.cellPadding
    ) {
      recalculateLineHeight();
    }

    if (
      (props.rowHeightUtils as RowHeightVirtualizationUtils)
        ?.compensateForLayoutShift &&
      props.rowHeightsOptions?.scrollAnchorRow &&
      props.colIndex === 0 && // once per row
      props.columnId === prevProps.columnId && // if this is still the same column
      props.rowIndex === prevProps.rowIndex && // if this is still the same row
      props.style?.top !== prevProps.style?.top // if the top position has changed
    ) {
      const previousTop = parseFloat(prevProps.style?.top as string);
      const currentTop = parseFloat(props.style?.top as string);

      (
        props.rowHeightUtils as RowHeightVirtualizationUtils
      ).compensateForLayoutShift(
        props.rowIndex,
        currentTop - previousTop,
        props.rowHeightsOptions.scrollAnchorRow
      );
    }

    if (
      props.popoverContext.popoverIsOpen !==
        prevProps.popoverContext.popoverIsOpen ||
      props.popoverContext.cellLocation !==
        prevProps.popoverContext.cellLocation ||
      props.renderCellPopover !== prevProps.renderCellPopover
    ) {
      handleCellPopover();
    }

    if (
      props.columnId !== prevProps.columnId ||
      props.rowIndex !== prevProps.rowIndex
    ) {
      setCellProps({});
    }
  });

  const setCellContentsRef = useCallback(
    (ref: HTMLDivElement | null) => {
      cellContentsRef.current = ref;
      contentObserverRef.current?.disconnect();
      contentObserverRef.current = null;

      if (ref && hasResizeObserver) {
        contentObserverRef.current = new window.ResizeObserver(() => {
          recalculateAutoHeight();
          recalculateLineHeight();
        });
        contentObserverRef.current.observe(ref);
      }
    },
    [recalculateAutoHeight, recalculateLineHeight]
  );

  const handleCellKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      const { props, cellProps } = latestRef.current;
      if (!getIsExpandable(props, cellProps)) return;
      if (getIsPopoverOpen(props, cellProps)) return;

      switch (event.key) {
        case keys.ENTER:
        case keys.F2:
          event.preventDefault();
          props.popoverContext.openCellPopover({
            rowIndex: props.visibleRowIndex,
            colIndex: props.colIndex,
          });
          break;
      }
    },
    []
  );

  const handleCellExpansionClick = useCallback(() => {
    const { props, cellProps } = latestRef.current;
    const {
      popoverContext: { openCellPopover, closeCellPopover },
      visibleRowIndex,
      colIndex,
    } = props;

    if (getIsPopoverOpen(props, cellProps)) {
      closeCellPopover();
    } else {
      openCellPopover({ rowIndex: visibleRowIndex, colIndex });
    }
  }, []);

  const onMouseEnter = useCallback(() => setIsHovered(true), []);
  const onMouseLeave = useCallback(() => setIsHovered(false), []);

  const {
    width,
    popoverContext,
    interactiveCellId,
    columnType,
    className,
    column,
    style,
    rowHeightUtils,
    rowHeightsOptions,
    rowManager,
    pagination,
    isLastCopyColumn = false,
    ...rest
  } = props;
  const { rowIndex, visibleRowIndex, colIndex, columnId } = rest;

  const isExpandable = getIsExpandable(props, cellProps);
  const popoverIsOpen = getIsPopoverOpen(props, cellProps);
  const showCellActions =
    isExpandable && (popoverIsOpen || isFocused || isHovered);

  const cellClasses = classNames(
    'euiDataGridRowCell',
    {
      [`euiDataGridRowCell--${columnType}`]: columnType,
      'euiDataGridRowCell--open': popoverIsOpen,
    },
    className
  );

  // classNames set by EuiDataGridCellWrapper
  const isControlColumn = cellClasses.includes(
    'euiDataGridRowCell--controlColumn'
  );

  const ariaRowIndex = pagination
    ? visibleRowIndex + 1 + pagination.pageSize * pagination.pageIndex
    : visibleRowIndex + 1;

  const {
    isExpandable: _, // Not a valid DOM property, so needs to be destructured out
    style: cellPropsStyle,
    className: cellPropsClassName,
    'data-test-subj': cellPropsDataTestSubj,
    ...consumerCellProps
  } = cellProps;

  const row =
    rowManager && !IS_JEST_ENVIRONMENT
      ? rowManager.getRow({
          rowIndex,
          visibleRowIndex,
          top: style!.top as string, // comes in as a `{float}px` string from react-window
          height: style!.height as number, // comes in as an integer from react-window
        })
      : undefined;

  const gridCellProps: EuiDataGridSetCellProps = {
    ...consumerCellProps,
    'data-test-subj': classNames('dataGridRowCell', cellPropsDataTestSubj),
    className: classNames(cellClasses, cellPropsClassName),
  };

  gridCellProps.style = {
    ...style, // set by react-window or the custom renderer
    top: style?.top ? 0 : undefined, // The cell's row will handle top positioning
    width, // column width, can be undefined
    lineHeight: rowHeightsOptions?.lineHeight ?? undefined, // lineHeight configuration
    ...cellPropsStyle, // apply anything from setCellProps({ style })
  };

  return (
    <RenderCellInRow row={row}>
      <GridCellDiv
        {...gridCellProps}
        ref={cellRef}
        columnId={columnId}
        columnIndex={colIndex}
        rowIndex={rowIndex}
        visibleRowIndex={visibleRowIndex}
        aria-rowindex={ariaRowIndex}
        tabIndex={isFocused ? 0 : -1}
        onKeyDown={handleCellKeyDown}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {isControlColumn && tabularCopyMarkers.hiddenNoCopyBoundary}
        <HandleInteractiveChildren
          cellEl={cellRef.current}
          updateCellFocusContext={updateCellFocusContext}
          renderFocusTrap={!isExpandable}
        >
          <EuiDataGridCellContent
            {...rest}
            setCellProps={setCellProps}
            column={column}
            columnType={columnType}
            isExpandable={isExpandable}
            isExpanded={popoverIsOpen}
            setCellContentsRef={setCellContentsRef}
            rowHeightsOptions={rowHeightsOptions}
            rowHeightUtils={rowHeightUtils}
            isControlColumn={isControlColumn}
            rowIndex={rowIndex}
            colIndex={colIndex}
          />
        </HandleInteractiveChildren>
        {isControlColumn
          ? tabularCopyMarkers.hiddenNoCopyBoundary
          : isLastCopyColumn
          ? tabularCopyMarkers.hiddenNewline
          : tabularCopyMarkers.hiddenTab}

        {isFocused && (
          <CellScreenReaderDescription
            columnName={column?.displayAsText || columnId}
            columnIndex={colIndex + 1}
            rowIndex={ariaRowIndex}
            canExpandCell={showCellActions}
          />
        )}

        {showCellActions && (
          <EuiDataGridCellActions
            rowIndex={rowIndex}
            colIndex={colIndex}
            column={column}
            onExpandClick={handleCellExpansionClick}
            popoverAnchorRef={popoverAnchorRef}
          />
        )}
      </GridCellDiv>
    </RenderCellInRow>
  );
};

export const EuiDataGridCell = memo(
  EuiDataGridCellComponent,
  areCellPropsEqual
);
EuiDataGridCell.displayName = 'EuiDataGridCell';

/**
 * Function component utilities for conditional rendering.
 * Used for DRYness and performance
 */

const RenderCellInRow: FunctionComponent<{
  children: ReactElement;
  row?: HTMLElement;
}> = memo(({ row, children }) =>
  row ? createPortal(children, row) : children
);
RenderCellInRow.displayName = 'RenderCellInRow';

const RenderTruncatedCellContent: FunctionComponent<{
  children: ReactElement;
  hasLineCountTruncation: boolean;
  rowHeight?: EuiDataGridRowHeightOption;
}> = memo(({ children, hasLineCountTruncation, rowHeight }) => {
  // If `hasLineCountTruncation` is true, we can rely on rowHeight being the correct type
  const lines = hasLineCountTruncation
    ? (rowHeight as { lineCount: number }).lineCount
    : undefined;

  return lines ? (
    <EuiTextBlockTruncate lines={lines} cloneElement>
      {children}
    </EuiTextBlockTruncate>
  ) : (
    children
  );
});
RenderTruncatedCellContent.displayName = 'RenderTruncatedCellContent';

/**
 * Function component utilities for easier hook usage
 */

const GridCellDiv = memo(
  forwardRef<
    HTMLDivElement,
    HTMLAttributes<HTMLDivElement> & {
      columnId: string;
      columnIndex: number;
      rowIndex: number;
      visibleRowIndex: number;
    }
  >(({ columnId, columnIndex, rowIndex, visibleRowIndex, ...props }, ref) => {
    const styles = useEuiMemoizedStyles(euiDataGridRowCellStyles);
    return (
      <div
        ref={ref}
        css={styles.euiDataGridRowCell}
        {...props}
        role="gridcell"
        // Data attributes to help target specific cells by either data or current cell location
        data-gridcell-column-id={columnId} // Static column ID name, not affected by column order
        data-gridcell-column-index={columnIndex} // Affected by column reordering
        data-gridcell-row-index={rowIndex} // Index from data, not affected by sorting or pagination
        data-gridcell-visible-row-index={visibleRowIndex} // Affected by sorting & pagination
      />
    );
  })
);
GridCellDiv.displayName = 'GridCellDiv';

const CellScreenReaderDescription: FunctionComponent<{
  columnName: string;
  columnIndex: number;
  rowIndex: number;
  canExpandCell: boolean;
}> = memo(({ columnName, columnIndex, rowIndex, canExpandCell }) => {
  const cellPosition = useEuiI18n(
    'euiDataGridCell.position',
    '{columnName}, column {columnIndex}, row {rowIndex}',
    { columnName, columnIndex, rowIndex }
  );
  const enterKeyPrompt = useEuiI18n(
    'euiDataGridCell.expansionEnterPrompt',
    'Press the Enter key to expand this cell.'
  );

  return (
    <EuiScreenReaderOnly>
      <p>
        {tabularCopyMarkers.hiddenNoCopyBoundary}
        {` - ${cellPosition}${canExpandCell ? `. ${enterKeyPrompt}` : ''}`}
        {tabularCopyMarkers.hiddenNoCopyBoundary}
      </p>
    </EuiScreenReaderOnly>
  );
});
CellScreenReaderDescription.displayName = 'CellScreenReaderDescription';
