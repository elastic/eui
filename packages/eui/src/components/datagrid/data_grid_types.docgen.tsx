/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent } from 'react';
import * as DataGridTypes from './data_grid_types';
import { EuiDataGridToolbarControlProps } from './controls/data_grid_toolbar_control';

// This file only exists for react-typescript-docgen (used by both EUI+ and Storybook),
// which has difficulty extracting typescript definitions that aren't directly props of
// components. NOTE: This file should *NOT* be exported publicly.
// @see packages/eui-docgen

/**
 * Controls which columns are visible and their order.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridColumnVisibility documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridColumnVisibility documentation as Markdown, for agents}
 */
export const EuiDataGridColumnVisibility: FunctionComponent<
  DataGridTypes.EuiDataGridColumnVisibility
> = () => <></>;

/**
 * Pagination settings of the grid.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridPaginationProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridPaginationProps documentation as Markdown, for agents}
 */
export const EuiDataGridPaginationProps: FunctionComponent<
  DataGridTypes.EuiDataGridPaginationProps
> = () => <></>;

/**
 * The sorted columns and the callback for sort changes.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridSorting documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridSorting documentation as Markdown, for agents}
 */
export const EuiDataGridSorting: FunctionComponent<
  DataGridTypes.EuiDataGridSorting
> = () => <></>;

/**
 * Definition of a data column.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridColumn documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridColumn documentation as Markdown, for agents}
 */
export const EuiDataGridColumn: FunctionComponent<
  DataGridTypes.EuiDataGridColumn
> = () => <></>;

/**
 * Configures the actions in a column header menu.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridColumnActions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridColumnActions documentation as Markdown, for agents}
 */
export const EuiDataGridColumnActions: FunctionComponent<
  DataGridTypes.EuiDataGridColumnActions
> = () => <></>;

/**
 * Props passed to each column cell action component.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridColumnCellActionProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridColumnCellActionProps documentation as Markdown, for agents}
 */
export const EuiDataGridColumnCellActionProps: FunctionComponent<
  DataGridTypes.EuiDataGridColumnCellActionProps
> = () => <></>;

/**
 * Definition of a leading or trailing control column.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridControlColumn documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridControlColumn documentation as Markdown, for agents}
 */
export const EuiDataGridControlColumn: FunctionComponent<
  DataGridTypes.EuiDataGridControlColumn
> = () => <></>;

/**
 * Defines a data schema: how to detect, sort and display it.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridSchemaDetector documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridSchemaDetector documentation as Markdown, for agents}
 */
export const EuiDataGridSchemaDetector: FunctionComponent<
  DataGridTypes.EuiDataGridSchemaDetector
> = () => <></>;

/**
 * Props passed to `renderCellValue`.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridCellValueElementProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridCellValueElementProps documentation as Markdown, for agents}
 */
export const EuiDataGridCellValueElementProps: FunctionComponent<
  DataGridTypes.EuiDataGridCellValueElementProps
> = () => <></>;

/**
 * Props passed to `renderCellPopover`.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridCellPopoverElementProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridCellPopoverElementProps documentation as Markdown, for agents}
 */
export const EuiDataGridCellPopoverElementProps: FunctionComponent<
  DataGridTypes.EuiDataGridCellPopoverElementProps
> = () => <></>;

/**
 * Controls which toolbar controls are shown and adds custom ones.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridToolBarVisibilityOptions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridToolBarVisibilityOptions documentation as Markdown, for agents}
 */
export const EuiDataGridToolBarVisibilityOptions: FunctionComponent<
  DataGridTypes.EuiDataGridToolBarVisibilityOptions
> = () => <></>;

/**
 * Places custom controls on the left and right of the toolbar.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridToolBarAdditionalControlsOptions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridToolBarAdditionalControlsOptions documentation as Markdown, for agents}
 */
export const EuiDataGridToolBarAdditionalControlsOptions: FunctionComponent<
  DataGridTypes.EuiDataGridToolBarAdditionalControlsOptions
> = () => <></>;

/**
 * Places custom controls before or after the left toolbar controls.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridToolBarAdditionalControlsLeftOptions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridToolBarAdditionalControlsLeftOptions documentation as Markdown, for agents}
 */
export const EuiDataGridToolBarAdditionalControlsLeftOptions: FunctionComponent<
  DataGridTypes.EuiDataGridToolBarAdditionalControlsLeftOptions
> = () => <></>;

/**
 * Props passed to `renderCustomToolbar`, with the default toolbar controls.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridCustomToolbarProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridCustomToolbarProps documentation as Markdown, for agents}
 */
export const EuiDataGridCustomToolbarProps: FunctionComponent<
  DataGridTypes.EuiDataGridCustomToolbarProps
> = () => <></>;

/**
 * Button used by the data grid toolbar controls, with an optional badge.
 *
 * @example
 * ```tsx
 * const columns = [{ id: 'name' }, { id: 'email' }];
 *
 * const data: Array<Record<string, string>> = [
 *   { name: 'Ada Lovelace', email: 'ada@example.com' },
 *   { name: 'Grace Hopper', email: 'grace@example.com' },
 * ];
 *
 * const [visibleColumns, setVisibleColumns] = useState(
 *   columns.map(({ id }) => id)
 * );
 *
 * <EuiDataGrid
 *   aria-label="Users"
 *   columns={columns}
 *   columnVisibility={{ visibleColumns, setVisibleColumns }}
 *   renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
 *   rowCount={data.length}
 *   toolbarVisibility={{
 *     additionalControls: {
 *       left: {
 *         prepend: (
 *           <EuiDataGridToolbarControl iconType="plusCircle">
 *             New user
 *           </EuiDataGridToolbarControl>
 *         ),
 *         append: (
 *           <EuiDataGridToolbarControl iconType="download">
 *             Export
 *           </EuiDataGridToolbarControl>
 *         ),
 *       },
 *       right: (
 *         <EuiButtonIcon aria-label="Refresh" iconType="refresh" size="xs" />
 *       ),
 *     },
 *     showColumnSelector: { allowReorder: false },
 *     showDisplaySelector: { allowRowHeight: false },
 *     showFullScreenSelector: false,
 *     showSortSelector: false,
 *   }}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridToolbarControl documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridToolbarControl documentation as Markdown, for agents}
 */
export const EuiDataGridToolbarControl: FunctionComponent<
  EuiDataGridToolbarControlProps
> = () => <></>;

/**
 * Controls what users can do in the column selector.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridToolBarVisibilityColumnSelectorOptions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridToolBarVisibilityColumnSelectorOptions documentation as Markdown, for agents}
 */
export const EuiDataGridToolBarVisibilityColumnSelectorOptions: FunctionComponent<
  DataGridTypes.EuiDataGridToolBarVisibilityColumnSelectorOptions
> = () => <></>;

/**
 * Controls what users can do in the display selector.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridToolBarVisibilityDisplaySelectorOptions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridToolBarVisibilityDisplaySelectorOptions documentation as Markdown, for agents}
 */
export const EuiDataGridToolBarVisibilityDisplaySelectorOptions: FunctionComponent<
  DataGridTypes.EuiDataGridToolBarVisibilityDisplaySelectorOptions
> = () => <></>;

/**
 * Props passed to `customRender` of the display selector.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridDisplaySelectorCustomRenderProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridDisplaySelectorCustomRenderProps documentation as Markdown, for agents}
 */
export const EuiDataGridDisplaySelectorCustomRenderProps: FunctionComponent<
  DataGridTypes.EuiDataGridDisplaySelectorCustomRenderProps
> = () => <></>;

export const ToolbarStorybookComponent: FunctionComponent<
  DataGridTypes.EuiDataGridProps & // We really just want toolbarVisibility and renderCustomToolbar from here, but typescript-docgen is unhappy if we Pick<>
    DataGridTypes.EuiDataGridToolBarVisibilityOptions &
    DataGridTypes.EuiDataGridToolBarAdditionalControlsOptions
> = () => <></>;

/**
 * Visual style of the grid.
 *
 * @example
 * ```tsx
 * const columns = [{ id: 'name' }, { id: 'amount' }];
 *
 * const data: Array<Record<string, string>> = [
 *   { name: 'Ada Lovelace', amount: '1200' },
 *   { name: 'Grace Hopper', amount: '950' },
 *   { name: 'Alan Turing', amount: '1480' },
 *   { name: 'Katherine Johnson', amount: '1105' },
 * ];
 *
 * const [visibleColumns, setVisibleColumns] = useState(
 *   columns.map(({ id }) => id)
 * );
 *
 * const gridStyle = useMemo<EuiDataGridStyle>(
 *   () => ({
 *     border: 'horizontal',
 *     cellPadding: 'l',
 *     fontSize: 's',
 *     footer: 'striped',
 *     header: 'underline',
 *     rowClasses: { 1: 'euiDataGridRow--marked' },
 *     rowHover: 'none',
 *     stickyFooter: false,
 *     stripes: true,
 *   }),
 *   []
 * );
 *
 * <EuiDataGrid
 *   aria-label="Payments"
 *   columns={columns}
 *   columnVisibility={{ visibleColumns, setVisibleColumns }}
 *   gridStyle={gridStyle}
 *   renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
 *   renderFooterCellValue={({ columnId }) =>
 *     columnId === 'amount' ? 'Total: 4,735' : null
 *   }
 *   rowCount={data.length}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridStyle documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridStyle documentation as Markdown, for agents}
 */
export const EuiDataGridStyle: FunctionComponent<
  DataGridTypes.EuiDataGridStyle
> = () => <></>;

/**
 * Default and per-row height settings.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridRowHeightsOptions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridRowHeightsOptions documentation as Markdown, for agents}
 */
export const EuiDataGridRowHeightsOptions: FunctionComponent<
  DataGridTypes.EuiDataGridRowHeightsOptions
> = () => <></>;

export const EuiDataGridHeightWidthProps: FunctionComponent<
  Pick<DataGridTypes.EuiDataGridProps, 'height' | 'width'>
> = () => <></>;

/**
 * Options passed to the underlying react-window grid.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridVirtualizationOptions documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridVirtualizationOptions documentation as Markdown, for agents}
 */
export const EuiDataGridVirtualizationOptions: FunctionComponent<
  DataGridTypes.EuiDataGridProps['virtualizationOptions']
> = () => <></>;

/**
 * Methods available through the grid `ref`.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridRefProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridRefProps documentation as Markdown, for agents}
 */
export const EuiDataGridRefProps: FunctionComponent<
  DataGridTypes.EuiDataGridRefProps
> = () => <></>;

/**
 * Settings for in-memory schema detection and sorting.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridInMemory documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridInMemory documentation as Markdown, for agents}
 */
export const EuiDataGridInMemory: FunctionComponent<
  DataGridTypes.EuiDataGridInMemory
> = () => <></>;

/**
 * Props passed to `renderCustomGridBody`.
 *
 * @see {@link https://eui.elastic.co/docs/components/data-grid/|EuiDataGridCustomBodyProps documentation}
 * @see {@link https://eui.elastic.co/docs/components/data-grid.md|EuiDataGridCustomBodyProps documentation as Markdown, for agents}
 */
export const EuiDataGridCustomBodyProps: FunctionComponent<
  DataGridTypes.EuiDataGridCustomBodyProps
> = () => <></>;
