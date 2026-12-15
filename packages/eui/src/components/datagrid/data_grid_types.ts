/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import {
  ComponentType,
  JSXElementConstructor,
  ReactNode,
  HTMLAttributes,
  CSSProperties,
  ReactElement,
  AriaAttributes,
  MutableRefObject,
  Ref,
  Component,
  ComponentClass,
  KeyboardEventHandler,
  JSX,
} from 'react';
import {
  VariableSizeGridProps,
  VariableSizeGrid as Grid,
  GridOnItemsRenderedProps,
  GridOnScrollProps,
} from 'react-window';
import { EuiListGroupItemProps } from '../list_group';
import { EuiButtonEmpty, EuiButtonIcon } from '../button';
import { ExclusiveUnion, CommonProps, OneOf } from '../common';
import { RowHeightUtilsType } from './utils/row_heights';
import { IconType } from '../icon';
import { EuiTokenProps } from '../token';
import { EuiPopoverProps } from '../popover';

// since react-window doesn't export a type with the imperative api only we can
// use this to omit the react-specific class component methods
export type ImperativeGridApi = Omit<Grid, keyof Component>;

export interface EuiDataGridToolbarProps {
  gridWidth: number;
  minSizeForControls?: number;
  toolbarVisibility: boolean | EuiDataGridToolBarVisibilityOptions;
  isFullScreen: boolean;
  fullScreenSelector: ReactNode;
  keyboardShortcuts: ReactNode;
  displaySelector: ReactNode;
  columnSelector: ReactNode;
  columnSorting: ReactNode;
  renderCustomToolbar?: (props: EuiDataGridCustomToolbarProps) => ReactElement;
}

/**
 * Props which are available for a custom toolbar rendering
 */
export interface EuiDataGridCustomToolbarProps {
  /**
   * `false` when the grid is narrower than `minSizeForControls` and not in fullscreen. The default toolbar then hides its left controls.
   */
  hasRoomForGridControls: boolean;
  /**
   * The fullscreen toggle, or `null` when `showFullScreenSelector` is `false`.
   */
  fullScreenControl: ReactNode;
  /**
   * The keyboard shortcuts button. When `showKeyboardShortcuts` is `false` it is visually hidden but still focusable.
   */
  keyboardShortcutsControl: ReactNode;
  /**
   * The display selector button and popover, or `null` when `showDisplaySelector` is `false`.
   */
  displayControl: ReactNode;
  /**
   * The column selector button and popover, or `null` when `showColumnSelector` is `false`.
   */
  columnControl: ReactNode;
  /**
   * The column sorting button and popover, or `null` when `showSortSelector` is `false` or no `sorting` prop is set.
   */
  columnSortingControl: ReactNode;
}

export interface EuiDataGridInMemoryRendererProps {
  inMemory: EuiDataGridInMemory;
  columns: EuiDataGridColumn[];
  rowCount: number;
  renderCellValue: EuiDataGridCellProps['renderCellValue'];
  onCellRender: (rowIndex: number, columnId: string, value: string) => void;
}

export interface DataGridWrapperRowsContentsShape {
  headerRowHeight: number;
  headerRow: ReactElement | null;
  footerRow: ReactElement | null;
}
export interface EuiDataGridSchema {
  [columnId: string]: { columnType: string | null };
}

export interface SchemaTypeScore {
  type: string;
  score: number;
}
export interface EuiDataGridSchemaDetector {
  /**
   * The name of this data type, matches {@link EuiDataGridColumn} / `schema`
   */
  type: string;
  /**
   * Called with the text of a cell, returns a score from 0 to 1 for how well it matches this type. Used with `inMemory`, which assigns a column the best-scoring type above 0.5.
   */
  detector: (value: string) => number;
  /**
   * Compares two cell values when sorting this type in memory, and must apply `direction` itself. `indexes` are the original row positions. Returns -1, 0 or 1.
   */
  comparator?: (
    a: string,
    b: string,
    direction: 'asc' | 'desc',
    indexes: { aIndex: number; bIndex: number }
  ) => -1 | 0 | 1;
  /**
   * The icon used to visually represent this data type. Accepts any `EuiIcon IconType`.
   */
  icon: IconType;
  /**
   * The color associated with this data type; it's used to color the icon token
   */
  color?: EuiTokenProps['color'] | string;
  /**
   * Text for how to represent an ascending sort of this data type, e.g. 'A -> Z'
   */
  sortTextAsc: ReactNode;
  /**
   * Text for how to represent a descending sort of this data type, e.g. 'Z -> A'
   */
  sortTextDesc: ReactNode;
  /**
   * Whether columns with this schema are sortable (defaults to true). Can be overridden at the individual {@link EuiDataGridColumn} level
   */
  isSortable?: boolean;
  /**
   * Capitalization applied to the cell text of columns with this schema.
   */
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize';
  /**
   * Default sort direction of columns with this schema. Can be overridden at the individual {@link EuiDataGridColumn} level
   */
  defaultSortDirection?: 'asc' | 'desc';
}

export interface EuiDataGridHeaderRowPropsSpecificProps {
  sorting?: EuiDataGridSorting;
  leadingControlColumns?: EuiDataGridControlColumn[];
  trailingControlColumns?: EuiDataGridControlColumn[];
  columns: EuiDataGridColumn[];
  columnWidths: EuiDataGridColumnWidths;
  schema: EuiDataGridSchema;
  schemaDetectors: EuiDataGridSchemaDetector[];
  defaultColumnWidth?: number | null;
  setColumnWidth: (columnId: string, width: number) => void;
  visibleColCount: number;
  setVisibleColumns: (columnId: string[]) => void;
  switchColumnPos: (colFromId: string, colToId: string) => void;
  gridStyles: EuiDataGridStyle;
  canDragAndDropColumns?: boolean;
}

export type EuiDataGridHeaderRowProps = CommonProps &
  HTMLAttributes<HTMLDivElement> &
  EuiDataGridHeaderRowPropsSpecificProps;

export interface EuiDataGridHeaderCellProps
  extends Omit<
    EuiDataGridHeaderRowPropsSpecificProps,
    'leadingControlColumns' | 'trailingControlColumns' | 'visibleColCount'
  > {
  index: number;
  column: EuiDataGridColumn;
  isLastColumn: boolean;
}

export interface EuiDataGridControlHeaderCellProps {
  index: number;
  isLastColumn: boolean;
  controlColumn: EuiDataGridControlColumn;
}

export interface EuiDataGridHeaderCellWrapperProps {
  children: ReactNode | ((renderFocusTrap: boolean) => ReactNode);
  id: string;
  index: number;
  isLastColumn: boolean;
  isLastCopyColumn?: boolean;
  isControlColumn?: boolean;
  width?: number | null;
  className?: string;
  'aria-label'?: AriaAttributes['aria-label'];
  'aria-labelledby'?: AriaAttributes['aria-labelledby'];
  hasColumnActions?: boolean;
  isDragging?: boolean;
  onKeyDown?: KeyboardEventHandler;
}

export type EuiDataGridFooterRowProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    rowIndex: number;
    leadingControlColumns: EuiDataGridControlColumn[];
    trailingControlColumns: EuiDataGridControlColumn[];
    columns: EuiDataGridColumn[];
    schema: EuiDataGridSchema;
    columnWidths: EuiDataGridColumnWidths;
    defaultColumnWidth?: number | null;
    renderCellValue: EuiDataGridCellProps['renderCellValue'];
    renderCellPopover?: EuiDataGridCellProps['renderCellPopover'];
    interactiveCellId: EuiDataGridCellProps['interactiveCellId'];
    visibleRowIndex?: number;
    visibleColCount: number;
    gridStyles: EuiDataGridStyle;
  };

export interface EuiDataGridVisibleRows {
  startRow: number;
  endRow: number;
  visibleRowCount: number;
}

export interface DataGridSortedContextShape {
  sorting?: EuiDataGridSorting;
  sortedRowMap: number[];
  getCorrectRowIndex: (visibleRowIndex: number) => number;
}

// An array of [x,y] coordinates. Note that the `y` value expected internally is a `visibleRowIndex`
export type EuiDataGridFocusedCell = [number, number];

export interface DataGridFocusContextShape {
  focusedCell?: EuiDataGridFocusedCell;
  setFocusedCell: (cell: EuiDataGridFocusedCell, forceUpdate?: boolean) => void;
  setIsFocusedCellInView: (isFocusedCellInView: boolean) => void;
  onFocusUpdate: (
    cell: EuiDataGridFocusedCell,
    updateFocus: Function
  ) => () => void;
  focusFirstVisibleInteractiveCell: () => void;
}

export interface DataGridCellPopoverContextShape {
  popoverIsOpen: boolean;
  // Note that the rowIndex used to locate cells internally is a `visibleRowIndex`
  cellLocation: { rowIndex: number; colIndex: number };
  openCellPopover(args: { rowIndex: number; colIndex: number }): void;
  closeCellPopover(): void;
  setPopoverAnchor(anchor: HTMLElement): void;
  setPopoverAnchorPosition(position: 'downLeft' | 'upLeft'): void;
  setPopoverContent(content: ReactNode): void;
  setCellPopoverProps: EuiDataGridCellPopoverElementProps['setCellPopoverProps'];
}

export type CommonGridProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    /**
     * An array of {@link EuiDataGridColumn} objects that define the available columns. Only the ones listed in `columnVisibility.visibleColumns` are rendered.
     */
    columns: EuiDataGridColumn[];
    /**
     * An array of {@link EuiDataGridControlColumn} objects. Used to define ancillary columns on the left side of the data grid.
     * Useful for adding items like checkboxes and buttons.
     */
    leadingControlColumns?: EuiDataGridControlColumn[];
    /**
     * An array of {@link EuiDataGridControlColumn} objects. Used to define ancillary columns on the right side of the data grid.
     * Useful for adding items like checkboxes and buttons.
     */
    trailingControlColumns?: EuiDataGridControlColumn[];
    /**
     * Controls which columns are shown and their order. The grid renders `visibleColumns` and calls `setVisibleColumns` when the user changes them, so keep both in state.
     */
    columnVisibility: EuiDataGridColumnVisibility;
    /**
     * Custom {@link EuiDataGridSchemaDetector} objects, added to the built-in `boolean`, `currency`, `datetime`, `numeric` and `json` schemas. Detection needs `inMemory`; set a column's `schema` to use one directly.
     */
    schemaDetectors?: EuiDataGridSchemaDetector[];
    /**
     * The total number of rows in the dataset, across all pages. Used to compute the page count and the rows rendered.
     */
    rowCount: number;
    /**
     * A function called to render a cell's value. Behind the scenes it is treated as a React component
     * allowing hooks, context, and other React concepts to be used. The function receives {@link EuiDataGridCellValueElementProps}
     * as its only argument.
     */
    renderCellValue: EuiDataGridCellProps['renderCellValue'];
    /**
     * An optional object of props passed to the `renderCellValue` component.
     * This API exists to make it easier to define your `renderCellValue` function
     * component statically, and not rerender due to other dependent state.
     */
    cellContext?: EuiDataGridCellProps['cellContext'];
    /**
     * Customizes the content of the cell expansion popover. Defaults to an `<EuiText>` around the cell value and an `<EuiPopoverFooter>` around the cell actions.
     * Treated as a React component, so hooks work. It receives {@link EuiDataGridCellPopoverElementProps} as its only argument.
     */
    renderCellPopover?: EuiDataGridCellProps['renderCellPopover'];
    /**
     * Renders each footer cell. Omit to render no footer row.
     * Treated as a React component, so hooks work. It receives {@link EuiDataGridCellValueElementProps} as its only argument.
     */
    renderFooterCellValue?: EuiDataGridCellProps['renderCellValue'];
    /**
     * Takes over the rendering of the grid body and cell placement, for example to remove virtualization. An escape hatch for very custom use cases.
     * Treated as a React component, so hooks work. It receives {@link EuiDataGridCustomBodyProps} as its only argument.
     */
    renderCustomGridBody?: (args: EuiDataGridCustomBodyProps) => ReactNode;
    /**
     * Replaces the default toolbar layout, to add custom buttons or reorder the default controls.
     * Called with {@link EuiDataGridCustomToolbarProps} as its only argument, and must return the toolbar element.
     */
    renderCustomToolbar?: EuiDataGridToolbarProps['renderCustomToolbar'];
    /**
     * Sets the grid style with a partial {@link EuiDataGridStyle} object.
     * Density changes in the display selector override `fontSize` and `cellPadding` unless `toolbarVisibility.showDisplaySelector.allowDensity` is `false`.
     */
    gridStyle?: EuiDataGridStyle;
    /**
     * Shows or hides the toolbar. A boolean toggles the whole toolbar, while an {@link EuiDataGridToolBarVisibilityOptions} object turns off individual controls or adds your own.
     */
    toolbarVisibility?: boolean | EuiDataGridToolBarVisibilityOptions;
    /**
     * When `false`, the header row is not rendered, which also removes column resizing and column actions.
     * @default true
     */
    headerVisibility?: boolean;
    /**
     * An {@link EuiDataGridInMemory} object that enables schema detection and in-memory sorting from the text each cell renders. Set it whenever possible.
     * If omitted, the grid treats all content as flat strings.
     */
    inMemory?: EuiDataGridInMemory;
    /**
     * A {@link EuiDataGridPaginationProps} object. Omit to disable pagination completely.
     */
    pagination?: EuiDataGridPaginationProps;
    /**
     * A {@link EuiDataGridSorting} object with the sorted columns, their direction and an `onSort` callback. In-memory sorting uses it too.
     * Omit to remove all sorting controls from the toolbar and column headers.
     */
    sorting?: EuiDataGridSorting;
    /**
     * Called with `{ columnId, width }` (width in pixels) when the user finishes resizing a column.
     */
    onColumnResize?: EuiDataGridOnColumnResizeHandler;
    /**
     * Minimum grid width in pixels to show the left toolbar controls (column selector, sorting and left additional controls). Ignored in fullscreen. Defaults to 479.
     */
    minSizeForControls?: number;
    /**
     * Sets the grid's height, forcing it to overflow in a scrollable container with cell virtualization. Ignored in fullscreen.
     */
    height?: CSSProperties['height'];
    /**
     * Sets the grid's width, forcing it to overflow in a scrollable container with cell virtualization. Ignored in fullscreen.
     */
    width?: CSSProperties['width'];
    /**
     * Allows customizing the underlying [react-window grid](https://react-window.vercel.app/#/api/VariableSizeGrid) props.
     */
    virtualizationOptions?: Pick<
      VariableSizeGridProps,
      | 'className'
      | 'style'
      | 'direction'
      | 'estimatedRowHeight'
      | 'estimatedColumnWidth'
      | 'overscanRowCount'
      | 'overscanColumnCount'
      | 'initialScrollTop'
      | 'initialScrollLeft'
      | 'onItemsRendered'
      | 'itemKey'
      | 'outerElementType'
    > & {
      /**
       * Called when the grid scrolls, from user scrolling or `scrollTo` calls. Receives react-window's scroll info plus the scroll and client sizes and whether the grid is at each edge.
       */
      onScroll?: (
        args: GridOnScrollProps & {
          scrollHeight: number;
          scrollWidth: number;
          clientHeight: number;
          clientWidth: number;
          isScrolledToBlockStart: boolean;
          isScrolledToBlockEnd: boolean;
          isScrolledToInlineStart: boolean;
          isScrolledToInlineEnd: boolean;
        }
      ) => void;
    };
    /**
     * A {@link EuiDataGridRowHeightsOptions} object that sets the default and per-row heights.
     * Row height changes in the display selector override it unless `toolbarVisibility.showDisplaySelector.allowRowHeight` is `false`.
     */
    rowHeightsOptions?: EuiDataGridRowHeightsOptions;
    /**
     * Called with the new fullscreen state when the user toggles it in the toolbar or exits with Escape. Not called when fullscreen is set through the `ref`.
     */
    onFullScreenChange?: (isFullScreen: boolean) => void;
  };

// Force either aria-label or aria-labelledby to be defined
export type EuiDataGridProps = OneOf<
  CommonGridProps,
  'aria-label' | 'aria-labelledby'
>;

export interface EuiDataGridRefProps {
  /**
   * Enters or exits fullscreen. Does not call `onFullScreenChange`.
   */
  setIsFullScreen: (isFullScreen: boolean) => void;
  /**
   * Focuses a cell by `rowIndex` (index in your data, the grid changes page if needed) and `colIndex` (counts control columns). Throws if the cell does not exist.
   * Use it to restore focus when a modal or flyout opened from the grid closes, so keyboard and screen reader users are not stranded.
   */
  setFocusedCell: (cell: { rowIndex: number; colIndex: number }) => void;
  /**
   * Opens the expansion popover of a cell by `rowIndex` (index in your data, the grid changes page if needed) and `colIndex`. Only works for expandable cells. Throws if the cell does not exist.
   */
  openCellPopover: (cell: { rowIndex: number; colIndex: number }) => void;
  /**
   * Closes any currently open popovers in the data grid.
   */
  closeCellPopover: () => void;
  /**
   * Scrolls the grid body to the given `scrollTop` and `scrollLeft` offsets, in pixels.
   */
  scrollTo?: ImperativeGridApi['scrollTo'];
  /**
   * Scrolls the grid body so the cell at `rowIndex` and/or `columnIndex` is visible, positioned by `align`. Indexes are not mapped for sorting or pagination, unlike `setFocusedCell`.
   */
  scrollToItem?: ImperativeGridApi['scrollToItem'];
}

export interface EuiDataGridColumnResizerProps {
  columnId: string;
  columnWidth: number;
  setColumnWidth: (columnId: string, width: number) => void;
  isLastColumn: boolean;
}

export interface EuiDataGridColumnSortingDraggableProps {
  id: string;
  direction: string;
  index: number;
  sorting: EuiDataGridSorting;
  schema: EuiDataGridSchema;
  schemaDetectors: EuiDataGridSchemaDetector[];
  /**
   * Value to be shown in column sorting popover.
   */
  display: string;
}

export interface EuiDataGridBodyProps {
  leadingControlColumns: EuiDataGridControlColumn[];
  trailingControlColumns: EuiDataGridControlColumn[];
  columns: EuiDataGridColumn[];
  visibleColCount: number;
  schema: EuiDataGridSchema;
  schemaDetectors: EuiDataGridSchemaDetector[];
  rowCount: number;
  visibleRows: EuiDataGridVisibleRows;
  renderCellValue: EuiDataGridCellProps['renderCellValue'];
  cellContext?: EuiDataGridCellProps['cellContext'];
  renderCellPopover?: EuiDataGridCellProps['renderCellPopover'];
  renderFooterCellValue?: EuiDataGridCellProps['renderCellValue'];
  renderCustomGridBody?: EuiDataGridProps['renderCustomGridBody'];
  interactiveCellId: EuiDataGridCellProps['interactiveCellId'];
  sorting?: EuiDataGridSorting;
  pagination?: Required<EuiDataGridPaginationProps>;
  setVisibleColumns: EuiDataGridHeaderRowProps['setVisibleColumns'];
  switchColumnPos: EuiDataGridHeaderRowProps['switchColumnPos'];
  onColumnResize?: EuiDataGridOnColumnResizeHandler;
  virtualizationOptions?: EuiDataGridProps['virtualizationOptions'];
  rowHeightsOptions?: EuiDataGridRowHeightsOptions;
  isFullScreen: boolean;
  gridStyles: EuiDataGridStyle;
  gridWidth: number;
  gridRef: MutableRefObject<Grid | null>;
  gridItemsRendered: MutableRefObject<GridOnItemsRenderedProps | null>;
  wrapperRef: MutableRefObject<HTMLDivElement | null>;
  className?: string;
  canDragAndDropColumns?: boolean;
  showHeader?: boolean;
}

export interface EuiDataGridCustomBodyProps {
  /**
   * The grid's own cell component, to render each cell in your custom body. You must pass a valid `colIndex` and `visibleRowIndex`,
   * and may pass other `EuiDataGridCell` props such as `isExpandable` or `renderCellValue`.
   */
  Cell: JSXElementConstructor<
    {
      colIndex: number;
      visibleRowIndex: number;
    } & Partial<EuiDataGridCellProps>
  >;
  /**
   * The currently visible columns are passed to your data grid renderer so that your
   * custom grid can automatically adjust to column hiding & reordering.
   */
  visibleColumns: EuiDataGridColumn[];
  /**
   * The rows visible on the current page. Slice your data with `startRow` and `endRow` to render only the current page.
   */
  visibleRowData: {
    startRow: number;
    endRow: number;
    visibleRowCount: number;
  };
  /**
   * Callback function to set custom props & attributes on the custom grid body's wrapping `div` element.
   * It's best to wrap calls to `setCustomGridBodyProps` in a `useEffect` hook
   */
  setCustomGridBodyProps: (props: EuiDataGridSetCustomGridBodyProps) => void;

  /**
   * The width of the grid, can be used by consumer as a layout utility
   */
  gridWidth: number;
  /**
   * The header row to render in your custom body, or `null` when `headerVisibility` is `false`.
   */
  headerRow: JSX.Element | null;
  /**
   * The footer row to render in your custom body, or `null` when `renderFooterCellValue` is not set.
   */
  footerRow: JSX.Element | null;
}

export type EuiDataGridSetCustomGridBodyProps = CommonProps &
  HTMLAttributes<HTMLDivElement> & {
    ref?: MutableRefObject<HTMLDivElement> | Ref<HTMLDivElement>;
  };

/**
 * Props shared between renderCellValue and renderCellPopover
 */
interface SharedRenderCellElementProps {
  /**
   * Index of the row being rendered, 0 represents the first row. This index always includes
   * pagination offset, meaning the first rowIndex in a grid is `pagination.pageIndex * pagination.pageSize`
   * so take care if you need to adjust the rowIndex to fit your data
   */
  rowIndex: number;
  /**
   * Index of the column being rendered, 0 represents the first column. This index accounts
   * for columns that have been hidden or reordered by the user, so take care if you need
   * to adjust the colIndex to fit your data
   */
  colIndex: number;
  /**
   * ID of the column being rendered, the value comes from the {@link EuiDataGridColumn} `id`
   */
  columnId: string;
  /**
   * The schema type of the column being rendered
   */
  schema?: string | null;
}

export type EuiDataGridSetCellProps = CommonProps &
  Omit<
    HTMLAttributes<HTMLDivElement>,
    'role' | 'tabIndex' | 'aria-rowindex'
  > & {
    isExpandable?: boolean;
  };

export interface EuiDataGridCellValueElementProps
  extends SharedRenderCellElementProps {
  /**
   * Callback function to set custom props & attributes on the cell's wrapping `div` element;
   * it's best to wrap calls to `setCellProps` in a `useEffect` hook
   */
  setCellProps: (props: EuiDataGridSetCellProps) => void;
  /**
   * Whether or not the cell is expandable, comes from the {@link EuiDataGridColumn} `isExpandable` which defaults to `true`
   */
  isExpandable: boolean;
  /**
   * Whether or not the cell is expanded
   */
  isExpanded: boolean;
  /**
   * When rendering the cell, `isDetails` is false; when the cell is expanded, `renderCellValue` is called again to render into the details popover and `isDetails` is true
   */
  isDetails: boolean;
}

export interface EuiDataGridCellPopoverElementProps
  extends SharedRenderCellElementProps {
  /**
   * The default `children` passed to the cell popover comes from the passed `renderCellValue` prop as a ReactElement.
   *
   * Allows wrapping the rendered content: `({ children }) => <div>{children}</div>` - or leave it out to render completely custom content.
   */
  children: ReactNode;
  /**
   * References the div element the cell contents have been rendered into. Primarily useful for processing the rendered text
   */
  cellContentsElement: HTMLDivElement;
  /**
   * An `EuiPopoverFooter` with the column's `cellActions` as `EuiButtonEmpty` buttons. Render `{cellActions}` to keep them, or leave it out to hide them or render your own.
   */
  cellActions: ReactNode;
  /**
   * For certain columns or schemas, you may want to fall back to the standard EuiDataGrid popover display.
   * If so, that component is provided here as a passed React function component for your usage.
   */
  DefaultCellPopover: JSXElementConstructor<EuiDataGridCellPopoverElementProps>;
  /**
   * Allows passing props to the wrapping cell expansion popover and panel.
   * Accepts any props that `EuiPopover` accepts, except for `button` and `closePopover`.
   */
  setCellPopoverProps: (
    props: Omit<EuiPopoverProps, 'button' | 'closePopover'>
  ) => void;
}

type CellContext = Omit<
  Record<string, any>,
  keyof EuiDataGridCellValueElementProps
>;
type CellPropsWithContext = CellContext & EuiDataGridCellValueElementProps;

export type RenderCellValue =
  | ((props: CellPropsWithContext) => ReactNode)
  | ComponentClass<CellPropsWithContext>;

export interface EuiDataGridCellProps {
  rowIndex: number;
  visibleRowIndex: number;
  colIndex: number;
  column?: EuiDataGridColumn;
  columnId: string;
  columnType?: string | null;
  width?: number;
  interactiveCellId: string;
  isExpandable: boolean;
  className?: string;
  popoverContext: DataGridCellPopoverContextShape;
  renderCellValue: RenderCellValue;
  cellContext?: CellContext;
  renderCellPopover?:
    | JSXElementConstructor<EuiDataGridCellPopoverElementProps>
    | ((props: EuiDataGridCellPopoverElementProps) => ReactNode);
  setRowHeight?: (height: number) => void;
  getRowHeight?: (rowIndex: number) => number;
  style?: CSSProperties;
  rowHeightsOptions?: EuiDataGridRowHeightsOptions;
  rowHeightUtils?: RowHeightUtilsType;
  rowManager?: EuiDataGridRowManager;
  pagination?: Required<EuiDataGridPaginationProps>;
  gridStyles: EuiDataGridStyle;
  isLastCopyColumn?: boolean;
}

export interface EuiDataGridCellState {
  cellProps: EuiDataGridSetCellProps;
  isFocused: boolean; // tracks if this cell has focus or not, used to enable tabIndex on the cell
  isHovered: boolean; // tracks if this cell is hovered, used to conditionally render cell actions
}

export type EuiDataGridCellValueProps = Omit<
  EuiDataGridCellProps,
  'width' | 'interactiveCellId' | 'popoverContext' | 'rowManager'
>;

export interface EuiDataGridControlColumn {
  /**
   * Used as the React `key` when rendering content
   */
  id: string;
  /**
   * Width of the column in pixels. Users cannot resize it.
   */
  width: number;
  /**
   * Component to render in the column header
   */
  headerCellRender: ComponentType;
  /**
   * Optional props to pass to the column header cell
   */
  headerCellProps?: HTMLAttributes<HTMLDivElement>;
  /**
   * Renders the cell of each row in this column. Called like `renderCellValue`, with {@link EuiDataGridCellValueElementProps}.
   */
  rowCellRender: EuiDataGridCellProps['renderCellValue'];
  /**
   * Renders this column's cell in the footer row, with {@link EuiDataGridCellValueElementProps}. Only rendered when `renderFooterCellValue` is set.
   */
  footerCellRender?: EuiDataGridCellProps['renderCellValue'];
  /**
   * Optional props to pass to the column footer cell
   */
  footerCellProps?: HTMLAttributes<HTMLDivElement>;
}
// The empty control column array fallbacks need to be cached, or
// they'll cause rerendering/remount issues in memoized dependencies
export const emptyControlColumns: EuiDataGridControlColumn[] = [];

export interface EuiDataGridColumn {
  /**
   * The unique identifier for this column. Used by `columnVisibility` and `sorting`, and as the header text when no `display` or `displayAsText` is set.
   */
  id: string;
  /**
   * Content of the column header. Falls back to `displayAsText`, then `id`. Use CSS to truncate complex content, and also set `displayAsText` for an accessible label.
   */
  display?: ReactNode;
  /**
   * Plain-text column name, shown in the column selector and sort controls, and used as the header `title` and accessible label. Falls back to `id`.
   * Also used as the header content when `display` is not set.
   */
  displayAsText?: string;
  /**
   * Props spread onto this column's header cell element, such as `className` or `data-test-subj`.
   */
  displayHeaderCellProps?: HTMLAttributes<HTMLDivElement>;
  /**
   * Initial width of the column in pixels. Columns without one share the remaining grid width, with a minimum of 100px each.
   */
  initialWidth?: number;
  /**
   * Defaults to true, always true if cellActions are defined. Defines whether or not the column's cells can be expanded with a popup onClick / keydown.
   */
  isExpandable?: boolean;
  /**
   * Whether this column's width can be changed by the user, defaults to true
   */
  isResizable?: boolean;
  /**
   * When `false`, the column cannot be added in the toolbar sort control and its header sort actions are disabled. Overrides the schema's `isSortable`.
   */
  isSortable?: boolean;
  /**
   * Direction used when the user adds this column to the sort in the toolbar. Falls back to the schema's `defaultSortDirection`, then `asc`.
   */
  defaultSortDirection?: 'asc' | 'desc';
  /**
   * A Schema to use for the column.
   * Built-in values are [`boolean`, `currency`, `datetime`, `numeric`, `json`] but can be expanded by defining your own {@link EuiDataGrid} `schemaDetectors` (for in-memory detection).
   * In general, it is advised to pass in a value here when you are sure of the schema ahead of time, so that you don't need to rely on the automatic detection.
   */
  schema?: string;
  /**
   * Configures the actions menu of the column header. Set to `false` to remove it, or use {@link EuiDataGridColumnActions} to hide, customize or add actions.
   */
  actions?: false | EuiDataGridColumnActions;
  /**
   * Action components shown as icon buttons when a cell is hovered or focused, and as buttons in the cell popover. Each receives {@link EuiDataGridColumnCellActionProps}.
   * A column with cell actions always has expandable cells.
   */
  cellActions?: EuiDataGridColumnCellAction[];
  /**
   * Configures the amount of cell action buttons immediately visible on a cell.
   * Any cell actions above this number will only display in the cell expansion popover.
   * Defaults to 2.
   */
  visibleCellActions?: number;
}

export type EuiDataGridColumnCellAction =
  ComponentType<EuiDataGridColumnCellActionProps>;

export interface EuiDataGridColumnActions {
  /**
   * Shows or hides the "Hide column" action. Pass `EuiListGroupItemProps` to customize it, which are merged with the default action.
   */
  showHide?: boolean | EuiListGroupItemProps;
  /**
   * Shows or hides the "Move left" action, which is disabled on the first column. Pass `EuiListGroupItemProps` to customize it, which are merged with the default action.
   */
  showMoveLeft?: boolean | EuiListGroupItemProps;
  /**
   * Shows or hides the "Move right" action. Pass `EuiListGroupItemProps` to customize it, which are merged with the default action.
   */
  showMoveRight?: boolean | EuiListGroupItemProps;
  /**
   * Shows or hides the ascending sort action. Needs the `sorting` prop and is disabled when the column's `isSortable` is `false`. Pass `EuiListGroupItemProps` to customize it.
   */
  showSortAsc?: boolean | EuiListGroupItemProps;
  /**
   * Shows or hides the descending sort action. Needs the `sorting` prop and is disabled when the column's `isSortable` is `false`. Pass `EuiListGroupItemProps` to customize it.
   */
  showSortDesc?: boolean | EuiListGroupItemProps;
  /**
   * Extra actions added after the default ones, as `EuiListGroupItemProps` objects. Clicking one also closes the actions popover.
   */
  additional?: EuiListGroupItemProps[];
}

export interface EuiDataGridColumnCellActionProps {
  /**
   * The index of the row that contains cell's data
   */
  rowIndex: number;
  /**
   * The index of the column that contains cell's data
   */
  colIndex: number;
  /**
   * The id of the column that contains the cell's data
   */
  columnId: string;
  /**
   * The button component to render the action with. On cell hover or focus it is an `EuiButtonIcon` whose size and color are fixed, so only its icon can change.
   * In the cell popover it is an `EuiButtonEmpty` that accepts any size, color or text.
   */
  Component: typeof EuiButtonEmpty | typeof EuiButtonIcon;
  /**
   * Determines whether the cell's action is displayed expanded (in the Popover)
   */
  isExpanded: boolean;
}

export interface EuiDataGridColumnVisibility {
  /**
   * An array of {@link EuiDataGridColumn} `id`s dictating the order and visibility of columns.
   */
  visibleColumns: string[];
  /**
   * Called with the new array of visible column ids when the user hides, shows or reorders columns. Update `visibleColumns` with it.
   */
  setVisibleColumns: (visibleColumns: string[]) => void;

  /** Enables reordering grid columns on drag and drop via the headers cells */
  canDragAndDropColumns?: boolean;
}

export interface EuiDataGridColumnWidths {
  [key: string]: number;
}
// Types for styling options, passed down through the `gridStyle` prop
export type EuiDataGridStyleFontSizes = 's' | 'm' | 'l';
export type EuiDataGridStyleBorders = 'all' | 'horizontal' | 'none';
export type EuiDataGridStyleHeader = 'shade' | 'underline';
export type EuiDataGridStyleFooter = 'shade' | 'overline' | 'striped';
export type EuiDataGridStyleRowHover = 'highlight' | 'none';
export type EuiDataGridStyleCellPaddings = 's' | 'm' | 'l';

export interface EuiDataGridStyle {
  /**
   * Size of fonts used within the row and column cells
   * @default m
   */
  fontSize?: EuiDataGridStyleFontSizes;
  /**
   * Defines the padding with the row and column cells
   * @default m
   */
  cellPadding?: EuiDataGridStyleCellPaddings;
  /**
   * Border used for the row and column cells
   * @default all
   */
  border?: EuiDataGridStyleBorders;
  /**
   * If set to true, rows will alternate zebra striping for clarity
   * @default false
   */
  stripes?: boolean;
  /**
   * Visual style for the column headers. Recommendation is to use the `underline` style in times when {@link EuiDataGrid} `toolbarVisibility` is set to `false`.
   * @default shade
   */
  header?: EuiDataGridStyleHeader;
  /**
   * Visual style for the column footers.
   * @default overline
   */
  footer?: EuiDataGridStyleFooter;
  /**
   * If set to true, the footer row will be sticky
   * @default true
   */
  stickyFooter?: boolean;
  /**
   * Will define what visual style to show on row hover
   * @default highlight
   */
  rowHover?: EuiDataGridStyleRowHover;
  /**
   * Maps a row index to space-separated class names added to that row, to highlight or style specific rows.
   */
  rowClasses?: { [rowIndex: number]: string };
  /**
   * Optional callback returning the current `gridStyle` config when changes occur from user input (e.g. toolbar display controls).
   * Can be used for, e.g. storing user `gridStyle` in a local storage object.
   */
  onChange?: (gridStyle: EuiDataGridStyle) => void;
}

export interface EuiDataGridToolBarVisibilityColumnSelectorOptions {
  /**
   * When `false`, removes the ability to show & hide columns through the UI
   */
  allowHide?: boolean;
  /**
   * When `false`, removes the ability to re-order columns through the UI
   */
  allowReorder?: boolean;
}

export interface EuiDataGridToolBarVisibilityDisplaySelectorOptions {
  /**
   * When `false`, removes the ability to change density display through the UI
   */
  allowDensity?: boolean;
  /**
   * When `false`, removes the ability to change row height display through the UI
   */
  allowRowHeight?: boolean;
  /**
   * When `false`, removes the ability to reset styles to default through the UI
   */
  allowResetButton?: boolean;
  /**
   * Allows appending additional content to the bottom of the display settings popover
   */
  additionalDisplaySettings?: ReactNode;
  /**
   * Replaces the content of the display selector popover. Called with the default controls as an object, and must return the content to render.
   */
  customRender?: EuiDataGridDisplaySelectorCustomRender;
}

export type EuiDataGridDisplaySelectorCustomRenderProps = {
  /**
   * The density control (font size and cell padding), or `null` when `allowDensity` is `false`.
   */
  densityControl: ReactNode;
  /**
   * The row height control, or `null` when `allowRowHeight` is `false`.
   */
  rowHeightControl: ReactNode;
  /**
   * The content passed as `additionalDisplaySettings`, or `null` when none was set.
   */
  additionalDisplaySettings: ReactNode;
  /**
   * The reset button, or `null` when `allowResetButton` is `false` or no display setting has changed.
   */
  resetButton: ReactNode;
};

export type EuiDataGridDisplaySelectorCustomRender = (
  args: EuiDataGridDisplaySelectorCustomRenderProps
) => ReactNode;

export interface EuiDataGridToolBarVisibilityOptions {
  /**
   * Shows the column selector, where users hide, show and reorder columns. A boolean or a {@link EuiDataGridToolBarVisibilityColumnSelectorOptions} object.
   * @default true
   */
  showColumnSelector?:
    | boolean
    | EuiDataGridToolBarVisibilityColumnSelectorOptions;
  /**
   * Allows the ability for the user to customize display settings such as grid density and row heights.
   * User changes will override what is provided in {@link EuiDataGridStyle} and {@link EuiDataGridRowHeightsOptions}
   * @default true
   */
  showDisplaySelector?:
    | boolean
    | EuiDataGridToolBarVisibilityDisplaySelectorOptions;
  /**
   * Shows the toolbar control for sorting rows by column values. Only available when the `sorting` prop is set.
   * @default true
   */
  showSortSelector?: boolean;
  /**
   * Displays a popover listing all keyboard controls and shortcuts for the data grid.
   * If set to `false`, the toggle will be visually hidden, but still focusable by keyboard and screen reader users.
   * @default true
   */
  showKeyboardShortcuts?: boolean;
  /**
   * Allows user to be able to fullscreen the data grid. If set to `false` make sure your grid fits within a large enough panel to still show the other controls.
   * @default true
   */
  showFullScreenSelector?: boolean;
  /**
   * If passed a `ReactNode`, appends the passed custom control into the left side of the toolbar, after the column & sort controls.
   * Or use {@link EuiDataGridToolBarAdditionalControlsOptions} to customize the location of your control.
   */
  additionalControls?: ReactNode | EuiDataGridToolBarAdditionalControlsOptions;
}

export interface EuiDataGridToolBarAdditionalControlsOptions {
  /**
   * If passed a `ReactNode`, appends the passed node into the left side of the toolbar, **after** the column & sort controls.
   * Or use {@link EuiDataGridToolBarAdditionalControlsLeftOptions} to customize the location of your control.
   * We recommend using `<EuiButtonEmpty size="xs" />` to match the existing controls on the left.
   */
  left?: ReactNode | EuiDataGridToolBarAdditionalControlsLeftOptions;
  /**
   * Will prepend the passed node into the right side of the toolbar, **before** the density & fullscreen controls.
   * We recommend using `<EuiButtonIcon size="xs" />` to match the existing controls on the right.
   */
  right?: ReactNode;
}

export interface EuiDataGridToolBarAdditionalControlsLeftOptions {
  /**
   * Will prepend the passed node into the left side of the toolbar, **before** the column & sort controls.
   */
  prepend?: ReactNode;
  /**
   * Will append the passed node into the left side of the toolbar, **after** the column & sort controls.
   */
  append?: ReactNode;
}

// ideally this would use a generic to enforce `pageSize` exists in `pageSizeOptions`,
// but TypeScript's default understanding of an array is number[] unless `as const` is used
// which defeats the generic's purpose & functionality as it would check for `number` in `number[]`
export interface EuiDataGridPaginationProps {
  /**
   * The index of the current page, starts at 0 for the first page
   */
  pageIndex: number;
  /**
   * How many rows to show per page. Pass `0` to show all rows and hide the page buttons.
   *
   * @default 10
   */
  pageSize?: number;
  /**
   * An array of page sizes the user can select from.
   * Pass `0` as one of the options to create a "Show all" option.
   * Pass an empty array to hide "Rows per page" select button.
   *
   * @default [10, 25, 50]
   */
  pageSizeOptions?: number[];
  /**
   * Called with the new page size when the user picks one from the "Rows per page" menu. Update `pageSize` with it.
   */
  onChangeItemsPerPage: (itemsPerPage: number) => void;
  /**
   * Called with the new zero-based page index when the user navigates to another page. Update `pageIndex` with it.
   */
  onChangePage: (pageIndex: number) => void;
}

export interface EuiDataGridColumnSortingConfig {
  id: string;
  direction: 'asc' | 'desc';
}

export interface EuiDataGridSorting {
  /**
   * Called with the full updated array of sorted columns when the user changes the sort in the toolbar or column header actions. Update `columns` with it.
   */
  onSort: (columns: EuiDataGridColumnSortingConfig[]) => void;
  /**
   * An array of the column ids currently being sorted and their sort direction. The array order determines the sort order. `{ id: 'A'; direction: 'asc' }`
   */
  columns: EuiDataGridColumnSortingConfig[];
}

export interface EuiDataGridInMemory {
  /**
   * How much the grid handles in memory. `enhancements` only detects schemas from the rendered page, `pagination` detects them from all rows,
   * and `sorting` also sorts all rows by their rendered text. Server-side pagination rules out in-memory sorting.
   */
  level: 'enhancements' | 'pagination' | 'sorting';
  /**
   * Ids of columns excluded from in-memory processing: their cells are not rendered for schema detection or sorting.
   */
  skipColumns?: string[];
}

export interface EuiDataGridInMemoryValues {
  [rowIndex: string]: { [columnId: string]: string };
}

export interface EuiDataGridOnColumnResizeData {
  columnId: string;
  width: number;
}

export type EuiDataGridOnColumnResizeHandler = (
  data: EuiDataGridOnColumnResizeData
) => void;

export type EuiDataGridScrollAnchorRow = 'start' | 'center' | undefined;

export type EuiDataGridRowHeightOption =
  | number
  | 'auto'
  | ExclusiveUnion<{ lineCount: number }, { height: number }>;

export interface EuiDataGridRowHeightsOptions {
  /**
   * Default height of all rows: a number of pixels, `'auto'` to fit the content, or an object with a `lineCount` or a `height`. Rows fit a single line when unset.
   */
  defaultHeight?: EuiDataGridRowHeightOption;
  /**
   * Beta. Makes `lineCount` a maximum: rows fit their content up to that many lines, instead of all being `lineCount` lines tall.
   * It has performance implications, so avoid it for heavy production usage.
   */
  autoBelowLineCount?: boolean;
  /**
   * Overrides the height of individual rows, keyed by row index, using the same values as `defaultHeight`.
   * Set `showDisplaySelector.allowRowHeight` to `false` in {@link EuiDataGridToolBarVisibilityOptions} when using it, because the display selector clears all row overrides.
   */
  rowHeights?: Record<number, EuiDataGridRowHeightOption>;
  /**
   * Sets the CSS `line-height` of all cells, for example `'1.5'`.
   */
  lineHeight?: string;
  /**
   * Optional callback returning the current `rowHeightsOptions` when changes occur from user input (e.g. toolbar display controls).
   * Can be used for, e.g. storing user `rowHeightsOptions` in a local storage object.
   */
  onChange?: (rowHeightsOptions: EuiDataGridRowHeightsOptions) => void;
  /**
   * Optional indicator of the row that should be used as an anchor for vertical layout shift compensation.
   * When set to 'start' or 'center', the topmost or middle visible row will try
   * to compensate for changes in their top offsets by adjusting the grid's scroll
   * position.
   */
  scrollAnchorRow?: EuiDataGridScrollAnchorRow;
}

export interface EuiDataGridRowManager {
  getRow(args: {
    rowIndex: number;
    visibleRowIndex: number;
    top: string;
    height: number;
  }): HTMLDivElement;
}
