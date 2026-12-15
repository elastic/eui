/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, PropsWithChildren } from 'react';
import classNames from 'classnames';
import { CommonProps } from '../../common';

import { EuiContextMenuItem } from '../../context_menu';

export interface EuiTableSortMobileItemProps
  extends PropsWithChildren,
    CommonProps {
  /**
   * Called when the item is clicked.
   */
  onSort?: () => void;
  /**
   * Indicates current option is the sorted on column
   */
  isSorted?: boolean;
  /**
   * Indicates which direction the current column is sorted on
   */
  isSortAscending?: boolean;
  /**
   * Column name used in the item's `aria-label` ("Sort {name} ascending/descending") instead of the children.
   */
  ariaLabel?: string;
}

/**
 * A menu item in `EuiTableSortMobile` that sorts by one column, showing the current sort direction as an icon.
 *
 * @see {@link https://eui.elastic.co/docs/components/custom-table/|EuiTableSortMobileItem documentation}
 * @see {@link https://eui.elastic.co/docs/components/custom-table.md|EuiTableSortMobileItem documentation as Markdown, for agents}
 */
export const EuiTableSortMobileItem: FunctionComponent<
  EuiTableSortMobileItemProps
> = ({
  children,
  onSort,
  isSorted,
  isSortAscending,
  className,
  ariaLabel,
  ...rest
}) => {
  let sortIcon = 'empty';
  if (isSorted) {
    sortIcon = isSortAscending ? 'sortUp' : 'sortDown';
  }

  const buttonClasses = classNames('euiTableSortMobileItem', className, {
    'euiTableSortMobileItem-isSorted': isSorted,
  });

  const columnTitle = ariaLabel ? ariaLabel : children;
  const statefulAriaLabel = `Sort ${columnTitle} ${
    isSortAscending ? 'descending' : 'ascending'
  }`;

  return (
    <EuiContextMenuItem
      className={buttonClasses}
      icon={sortIcon}
      onClick={onSort}
      aria-label={statefulAriaLabel}
      {...rest}
    >
      {children}
    </EuiContextMenuItem>
  );
};
