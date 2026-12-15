/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  HTMLAttributes,
  ReactNode,
  FunctionComponent,
  ElementType,
  useMemo,
} from 'react';
import classNames from 'classnames';
import { CommonProps } from '../common';

import { useEuiMemoizedStyles } from '../../services';
import { euiFlexGridStyles } from './flex_grid.styles';

export const DIRECTIONS = ['row', 'column'] as const;
export type FlexGridDirection = (typeof DIRECTIONS)[number];

export const ALIGN_ITEMS = [
  'stretch',
  'start',
  'end',
  'center',
  'baseline',
] as const;
export type FlexGridAlignItems = (typeof ALIGN_ITEMS)[number];

export const GUTTER_SIZES = ['none', 's', 'm', 'l', 'xl'] as const;
export type FlexGridGutterSize = (typeof GUTTER_SIZES)[number];

export interface EuiFlexGridProps {
  /**
   * ReactNode to render as this component's content
   */
  children?: ReactNode;
  /**
   * Number of columns. Accepts `1-4`
   */
  columns?: 1 | 2 | 3 | 4; // Leave this as inline so the props table correctly parses it
  /**
   * `row` fills each row left to right before starting the next. `column` fills each column top to bottom, with the row count calculated from the number of children and `columns`.
   */
  direction?: FlexGridDirection;
  /**
   * Vertical alignment of each item within its grid row
   */
  alignItems?: FlexGridAlignItems;
  /**
   * Gap between grid items, in both rows and columns. `none` removes it.
   */
  gutterSize?: FlexGridGutterSize;
  /**
   * Collapses the grid to a single column below the `m` breakpoint, so each item takes the full width.
   */
  responsive?: boolean;

  /**
   * The element or component to render as the grid container
   * @default div
   */
  component?: ElementType;
}

/**
 * A CSS grid layout with a fixed number of equal-width columns, for laying out items in rows and columns.
 *
 * @example
 * ```tsx
 * <EuiFlexGrid columns={3}>
 *   <EuiFlexItem>One</EuiFlexItem>
 *   <EuiFlexItem>Two</EuiFlexItem>
 *   <EuiFlexItem>Three</EuiFlexItem>
 *   <EuiFlexItem>Four</EuiFlexItem>
 *   <EuiFlexItem>Five</EuiFlexItem>
 *   <EuiFlexItem>Six</EuiFlexItem>
 * </EuiFlexGrid>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/flex-grid/|EuiFlexGrid documentation}
 * @see {@link https://eui.elastic.co/docs/components/flex-grid.md|EuiFlexGrid documentation as Markdown, for agents}
 */
export const EuiFlexGrid: FunctionComponent<
  CommonProps & HTMLAttributes<HTMLDivElement> & EuiFlexGridProps
> = ({
  children,
  className,
  style,
  gutterSize = 'l',
  direction = 'row',
  alignItems = 'stretch',
  responsive = true,
  columns = 1,
  component: Component = 'div',
  ...rest
}) => {
  const classes = classNames('euiFlexGrid', className);

  const styles = useEuiMemoizedStyles(euiFlexGridStyles);
  const cssStyles = [
    styles.euiFlexGrid,
    styles.gutterSizes[gutterSize],
    styles.direction[direction],
    styles.alignItems[alignItems],
    styles.columnCount[columns],
    responsive && styles.responsive,
  ];

  const columnDirectionStyles = useMemo(() => {
    if (direction === 'column') {
      const rowsToRender = Math.ceil(React.Children.count(children) / columns);
      return { gridTemplateRows: `repeat(${rowsToRender}, 1fr)` };
    }
  }, [direction, columns, children]);

  return (
    <Component
      css={cssStyles}
      className={classes}
      style={
        columnDirectionStyles ? { ...style, ...columnDirectionStyles } : style
      }
      {...rest}
    >
      {children}
    </Component>
  );
};
EuiFlexGrid.displayName = 'EuiFlexGrid';
