/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  CSSProperties,
  FunctionComponent,
  ReactNode,
  TdHTMLAttributes,
} from 'react';
import classNames from 'classnames';

import { CommonProps } from '../common';
import {
  useEuiMemoizedStyles,
  HorizontalAlignment,
  LEFT_ALIGNMENT,
} from '../../services';

import { useEuiTableIsResponsive } from './mobile/responsive_context';
import { resolveWidthPropsAsStyle } from './utils';
import { EuiTableCellContent } from './_table_cell_content';
import { euiTableRowCellStyles } from './table_row_cell.styles';
import type {
  EuiTableStickyCellOptions,
  EuiTableSharedWidthProps,
} from './types';
import { _useEuiTableStickyCellStyles } from './table_cells_shared.styles';

interface EuiTableRowCellSharedPropsShape extends EuiTableSharedWidthProps {
  /**
   * Horizontal alignment of the text in the cell
   */
  align?: HorizontalAlignment;
  /**
   * Creates a text wrapper around cell content that helps word break or truncate
   * long text correctly.
   * @default true
   */
  textOnly?: boolean;
  /**
   * Truncates overflowing text. Use `true` for a single line, or an object with `lines` set to the number of lines to truncate to.
   * @default false
   */
  truncateText?: boolean | { lines: number };
}

export interface EuiTableRowCellMobileOptionsShape
  extends EuiTableRowCellSharedPropsShape {
  /**
   * If false, will not render the cell at all for mobile
   * @default true
   */
  show?: boolean;
  /**
   * Only show for mobile? If true, will not render the column at all for desktop
   * @default false
   */
  only?: boolean;
  /**
   * Custom render/children if different from desktop
   */
  render?: ReactNode;
  /**
   * The column's header for use in mobile view (automatically passed down
   * when using `EuiBasicTable`).
   * Or pass `false` to not show a header at all.
   */
  header?: ReactNode | boolean;
  /**
   * Increase text size compared to rest of cells
   * @default false
   */
  enlarge?: boolean;
  /**
   * Applies the value to the width of the cell in mobile view (typically 50%)
   * @default 50%
   */
  width?: CSSProperties['width'];
}

export interface EuiTableRowCellProps extends EuiTableRowCellSharedPropsShape {
  /**
   * Vertical alignment of the content in the cell
   */
  valign?: TdHTMLAttributes<HTMLTableCellElement>['valign'];
  /**
   * Indicates whether the cell should be marked as the heading for its row
   */
  setScopeRow?: boolean;
  /**
   * Indicates if the cell is dedicated to row actions
   * (used for mobile styling and desktop action hover behavior)
   */
  hasActions?: boolean | 'custom';
  /**
   * Indicates if the column is dedicated as the expandable row toggle
   */
  isExpander?: boolean;
  /**
   * Mobile options for displaying differently at small screens;
   * See `EuiTableRowCellMobileOptionsShape`
   */
  mobileOptions?: EuiTableRowCellMobileOptionsShape;
  /**
   * Content rendered outside the visible cell content wrapper. Useful for, e.g. screen reader text.
   *
   * Used by EuiBasicTable to render hidden copy markers
   */
  append?: ReactNode;
  /**
   * Whether the cell should stick to a side of the table.
   *
   * This option is not applied in the responsive cards layout - see
   * `responsiveBreakpoint`.
   *
   * Currently, it can only be used when the cell is in the first or the last
   * column of a table.
   *
   * When set to `true` and `hasBackground: false` is set on the table,
   * `--euiTableCellStickyBackgroundColor` CSS variable should be set to match
   * the background color of the element containing the table.
   * Otherwise, the sticky cell will use the default `backgroundBasePlain`
   * background color.
   * @internal
   * @beta
   * @default false
   */
  sticky?: EuiTableStickyCellOptions;
}

type Props = CommonProps &
  // Omitting valign and re-adding in EuiTableRowCellProps so it shows up in the props table
  Omit<TdHTMLAttributes<HTMLTableCellElement>, 'valign'> &
  EuiTableRowCellProps;

/**
 * Renders a `<td>` body cell of an `EuiTable`, or a `<th scope="row">` with `setScopeRow`.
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
 * @see {@link https://eui.elastic.co/docs/components/custom-table/|EuiTableRowCell documentation}
 * @see {@link https://eui.elastic.co/docs/components/custom-table.md|EuiTableRowCell documentation as Markdown, for agents}
 */
export const EuiTableRowCell: FunctionComponent<Props> = ({
  align = LEFT_ALIGNMENT,
  children,
  className,
  truncateText,
  setScopeRow,
  textOnly = true,
  hasActions,
  isExpander,
  style: _style,
  width: width,
  minWidth: minWidth,
  maxWidth: maxWidth,
  valign = 'middle',
  mobileOptions,
  append,
  sticky,
  ...rest
}) => {
  const isResponsive = useEuiTableIsResponsive();
  const styles = useEuiMemoizedStyles(euiTableRowCellStyles);
  const stickyStyles = _useEuiTableStickyCellStyles(sticky);
  const cssStyles = [
    styles.euiTableRowCell,
    setScopeRow && styles.rowHeader,
    isExpander && styles.isExpander,
    hasActions && styles.hasActions,
    styles[valign],
    ...(isResponsive
      ? [
          styles.mobile.mobile,
          mobileOptions?.enlarge && styles.mobile.enlarge,
          hasActions === 'custom' && styles.mobile.customActions,
          hasActions === true && styles.mobile.actions,
          isExpander && styles.mobile.expander,
        ]
      : [
          styles.desktop.desktop,
          hasActions && styles.desktop.actions,
          stickyStyles,
        ]),
  ];

  const cellClasses = classNames('euiTableRowCell', className, {
    'euiTableRowCell--hasActions': hasActions,
    'euiTableRowCell--isExpander': isExpander,
  });

  const getResponsiveWidth = (
    defaultWidth?: string | number,
    mobileWidth?: string | number
  ) => {
    if (isResponsive) {
      if (hasActions || isExpander) {
        // On mobile, actions are shifted to a right column via CSS
        return undefined;
      }

      return mobileWidth;
    }

    return defaultWidth;
  };

  const inlineWidthStyles = resolveWidthPropsAsStyle(_style, {
    width: getResponsiveWidth(width, mobileOptions?.width),
    minWidth: getResponsiveWidth(minWidth, mobileOptions?.minWidth),
    maxWidth: getResponsiveWidth(maxWidth, mobileOptions?.maxWidth),
  });

  const Element = setScopeRow ? 'th' : 'td';
  const sharedProps = {
    scope: setScopeRow ? 'row' : undefined,
    style: {
      ..._style,
      ...inlineWidthStyles,
    },
    css: cssStyles,
    ...rest,
  };
  const sharedContentProps = {
    align,
    textOnly,
    truncateText,
    hasActions: hasActions || isExpander,
  };

  if (isResponsive) {
    // Mobile view
    if (mobileOptions?.show === false) {
      return null;
    } else {
      return (
        <Element className={cellClasses} {...sharedProps}>
          {mobileOptions?.header && (
            <div
              className="euiTableRowCell__mobileHeader"
              css={styles.euiTableRowCell__mobileHeader}
            >
              {mobileOptions.header}
            </div>
          )}
          <EuiTableCellContent
            {...sharedContentProps}
            align={mobileOptions?.align ?? 'left'} // Default to left aligned mobile cells, unless consumers specifically set an alignment for mobile
            truncateText={mobileOptions?.truncateText ?? truncateText}
            textOnly={mobileOptions?.textOnly ?? textOnly}
          >
            {mobileOptions?.render || children}
          </EuiTableCellContent>
          {append}
        </Element>
      );
    }
  } else {
    // Desktop view
    if (mobileOptions?.only) {
      return null;
    } else {
      return (
        <Element
          className={cellClasses}
          {...sharedProps}
          data-sticky={sticky?.side}
        >
          <EuiTableCellContent {...sharedContentProps}>
            {children}
          </EuiTableCellContent>
          {append}
        </Element>
      );
    }
  }
};
