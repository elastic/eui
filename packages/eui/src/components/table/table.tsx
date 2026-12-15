/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, TableHTMLAttributes, useRef } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles, type EuiBreakpointSize } from '../../services';
import { CommonProps } from '../common';

import {
  useIsEuiTableResponsive,
  EuiTableIsResponsiveContext,
} from './mobile/responsive_context';
import { EuiTableVariantContext } from './table_context';
import { euiTableStyles } from './table.styles';
import { usePropsWithComponentDefaults } from '../provider/component_defaults';
import { euiContainerCSS } from '../../global_styling';
import { EUI_TABLE_CSS_CONTAINER_NAME } from './const';
import { EuiTableStickyScrollbar } from './sticky_scrollbar';
import { EuiTableStickyHeader } from './sticky_header/sticky_header';
import { EuiTableStoreProvider } from './store/provider';

export interface EuiTableProps
  extends CommonProps,
    TableHTMLAttributes<HTMLTableElement> {
  /**
   * Uses a smaller font size and tighter cell padding for dense tables.
   */
  compressed?: boolean;
  /**
   * Named breakpoint. Below this size, the table will collapse
   * into responsive cards.
   *
   * Pass `false` to never collapse to a mobile view, or inversely,
   * `true` to always render mobile-friendly cards.
   *
   * @default m
   */
  responsiveBreakpoint?: EuiBreakpointSize | boolean;
  /**
   * Sets the `table-layout` CSS property. `fixed` sizes columns from the first row and width props, `auto` sizes them from their content.
   * @default 'fixed'
   */
  tableLayout?: 'fixed' | 'auto';
  /**
   * Gives the table the plain base background color. Set to `false` to let the parent background show through.
   * @default true
   */
  hasBackground?: boolean;
  /**
   * Allow the table to grow over 100% of the container inline size
   * (width in horizontal writing-mode) and enable scrolling on overflow.
   *
   * This should only be used with [`tableLayout`]{@link EuiTableProps#tableLayout}
   * set to `auto`.
   * @beta
   * @default false
   */
  scrollableInline?: boolean;
  /**
   * Make the horizontal scrollbar visible even if the table is larger
   * than the viewport height. Useful for long tables when the native browser
   * scrollbar is at the bottom of the table and hard to reach.
   *
   * This prop requires [`scrollableInline`](#scrollableInline) to be `true`.
   * @beta
   * @default false
   */
  stickyScrollbar?: boolean;
  /**
   * When enabled, the table header will stick to the top of the viewport as users
   * scroll through long tables. This enhances usability by maintaining column
   * context during vertical scrolling and unifies the scrolling experience
   * between EuiTable components and EuiDataGrid.
   *
   * This feature should be used in places where it's possible for the table
   * to grow longer than the viewport.
   *
   * @beta
   * @default false
   */
  stickyHeader?: boolean;
}

/**
 * EuiTable is a low-level building block component used to render tabular data
 * in a customized way.
 *
 * It should only be used when confirmed that [EuiBasicTable]{@link EuiBasicTable}
 * and [EuiInMemoryTable]{@link EuiInMemoryTable} are not flexible enough
 * for the purposes of the job.
 *
 * @example
 * ```tsx
 * <EuiTable>
 *   <EuiTableHeader>
 *     <EuiTableHeaderCell>Name</EuiTableHeaderCell>
 *     <EuiTableHeaderCell align="right">Size</EuiTableHeaderCell>
 *   </EuiTableHeader>
 *   <EuiTableBody>
 *     <EuiTableRow>
 *       <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
 *         report.pdf
 *       </EuiTableRowCell>
 *       <EuiTableRowCell align="right" mobileOptions={{ header: 'Size' }}>
 *         2 MB
 *       </EuiTableRowCell>
 *     </EuiTableRow>
 *     <EuiTableRow>
 *       <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
 *         notes.txt
 *       </EuiTableRowCell>
 *       <EuiTableRowCell align="right" mobileOptions={{ header: 'Size' }}>
 *         12 KB
 *       </EuiTableRowCell>
 *     </EuiTableRow>
 *   </EuiTableBody>
 * </EuiTable>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/custom-table/|EuiTable documentation}
 * @see {@link https://eui.elastic.co/docs/components/custom-table.md|EuiTable documentation as Markdown, for agents}
 */
export const EuiTable: FunctionComponent<EuiTableProps> = (originalProps) => {
  const {
    children,
    className,
    compressed,
    tableLayout = 'fixed',
    hasBackground = true,
    responsiveBreakpoint,
    scrollableInline = false,
    stickyScrollbar = false,
    stickyHeader = false,
    ...rest
  } = usePropsWithComponentDefaults('EuiTable', originalProps);
  const tableWrapperRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const isResponsive = useIsEuiTableResponsive(responsiveBreakpoint);

  const classes = classNames('euiTable', className);

  const styles = useEuiMemoizedStyles(euiTableStyles);
  const tableStyles = [
    styles.euiTable,
    scrollableInline && styles.euiTableScrollableInline,
    styles.layout[tableLayout],
    (!compressed || isResponsive) && styles.uncompressed,
    compressed && !isResponsive && styles.compressed,
    hasBackground && styles.hasBackground,
    isResponsive ? styles.mobile : styles.desktop,
  ];
  const cssStyles = [
    euiContainerCSS('normal', EUI_TABLE_CSS_CONTAINER_NAME, true),
    scrollableInline && styles.scrollableWrapper,
  ];

  return (
    <EuiTableStoreProvider>
      {stickyHeader && (
        <EuiTableStickyHeader
          scrollableInline={scrollableInline}
          tableRef={tableRef}
          tableWrapperRef={tableWrapperRef}
          compressed={compressed}
          isResponsive={isResponsive}
        />
      )}
      <div className="euiTable__wrapper" css={cssStyles} ref={tableWrapperRef}>
        <table
          tabIndex={-1}
          css={tableStyles}
          className={classes}
          ref={tableRef}
          {...rest}
        >
          <EuiTableIsResponsiveContext.Provider value={isResponsive}>
            <EuiTableVariantContext.Provider value={{ hasBackground }}>
              {children}
            </EuiTableVariantContext.Provider>
          </EuiTableIsResponsiveContext.Provider>
        </table>
      </div>
      {scrollableInline && stickyScrollbar && (
        <EuiTableStickyScrollbar tableWrapperRef={tableWrapperRef} />
      )}
    </EuiTableStoreProvider>
  );
};
