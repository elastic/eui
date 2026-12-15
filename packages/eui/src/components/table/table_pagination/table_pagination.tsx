/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  FunctionComponent,
  useState,
  useMemo,
  useCallback,
} from 'react';

import { EuiButtonEmpty } from '../../button';
import { EuiContextMenuItem, EuiContextMenuPanel } from '../../context_menu';
import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiPagination, EuiPaginationProps } from '../../pagination';
import { EuiPopover } from '../../popover';
import { EuiI18n } from '../../i18n';

import { usePropsWithComponentDefaults } from '../../provider/component_defaults';
import { euiTablePaginationDefaults } from './table_pagination_defaults';

export type PageChangeHandler = EuiPaginationProps['onPageClick'];
export type ItemsPerPageChangeHandler = (pageSize: number) => void;

export interface EuiTablePaginationProps
  extends Omit<EuiPaginationProps, 'onPageClick'> {
  /**
   * Option to completely hide the "Rows per page" selector.
   *
   * @default true
   */
  showPerPageOptions?: boolean;
  /**
   * Current selection for "Rows per page".
   * Pass `0` to display the selected "Show all" option and hide the pagination.
   *
   * @default 10
   */
  itemsPerPage?: number;
  /**
   * Custom array of options for "Rows per page".
   * Pass `0` as one of the options to create a "Show all" option.
   *
   * @default [10, 25, 50]
   */
  itemsPerPageOptions?: number[];
  /**
   * Called with the chosen number of rows (`0` for "Show all rows") when the user picks an option.
   */
  onChangeItemsPerPage?: ItemsPerPageChangeHandler;
  /**
   * Called with the zero-based index of the page the user selects. Receives `-1` for the last page when `pageCount` is `0`.
   */
  onChangePage?: PageChangeHandler;
  /**
   * The `id` of the table being controlled. Set as `aria-controls` on the page buttons, and the table is focused after a page click.
   */
  'aria-controls'?: string;
  /**
   * Accessible name of the pagination navigation.
   */
  'aria-label'?: string;
}

/**
 * Pagination controls for a table, with a "Rows per page" selector.
 *
 * @example
 * ```tsx
 * const totalEntries = 1250;
 * const [activePage, setActivePage] = useState(0);
 * const [itemsPerPage, setItemsPerPage] = useState(10);
 * const pageCount = itemsPerPage ? Math.ceil(totalEntries / itemsPerPage) : 1;
 *
 * <EuiTablePagination
 *   aria-label="Table pagination example"
 *   pageCount={pageCount}
 *   activePage={activePage}
 *   onChangePage={setActivePage}
 *   itemsPerPage={itemsPerPage}
 *   itemsPerPageOptions={[10, 20, 0]}
 *   onChangeItemsPerPage={(pageSize) => {
 *     setItemsPerPage(pageSize);
 *     setActivePage(0);
 *   }}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/table-pagination/|EuiTablePagination documentation}
 * @see {@link https://eui.elastic.co/docs/components/table-pagination.md|EuiTablePagination documentation as Markdown, for agents}
 */
export const EuiTablePagination: FunctionComponent<EuiTablePaginationProps> = (
  props
) => {
  const {
    activePage,
    itemsPerPage = euiTablePaginationDefaults.itemsPerPage,
    itemsPerPageOptions = euiTablePaginationDefaults.itemsPerPageOptions,
    showPerPageOptions = euiTablePaginationDefaults.showPerPageOptions,
    onChangeItemsPerPage,
    onChangePage,
    pageCount,
    ...rest
  } = usePropsWithComponentDefaults('EuiTablePagination', props);

  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const togglePopover = useCallback(() => {
    setIsPopoverOpen((isOpen) => !isOpen);
  }, []);

  const closePopover = useCallback(() => {
    setIsPopoverOpen(false);
  }, []);

  const button = (
    <EuiButtonEmpty
      size="xs"
      color="text"
      iconType="chevronSingleDown"
      iconSide="right"
      data-test-subj="tablePaginationPopoverButton"
      onClick={togglePopover}
    >
      {itemsPerPage === 0 ? (
        <EuiI18n
          token="euiTablePagination.allRows"
          default="Showing all rows"
        />
      ) : (
        <>
          <EuiI18n
            token="euiTablePagination.rowsPerPage"
            default="Rows per page"
          />
          : {itemsPerPage}
        </>
      )}
    </EuiButtonEmpty>
  );

  const items = useMemo(
    () =>
      itemsPerPageOptions.map((itemsPerPageOption) => (
        <EuiContextMenuItem
          key={itemsPerPageOption}
          icon={itemsPerPageOption === itemsPerPage ? 'check' : 'empty'}
          aria-current={
            itemsPerPageOption === itemsPerPage ? 'true' : undefined
          }
          onClick={() => {
            closePopover();
            onChangeItemsPerPage?.(itemsPerPageOption);
          }}
          data-test-subj={`tablePagination-${itemsPerPageOption}-rows`}
        >
          {itemsPerPageOption === 0 ? (
            <EuiI18n
              token="euiTablePagination.rowsPerPageOptionShowAllRows"
              default="Show all rows"
            />
          ) : (
            <EuiI18n
              token="euiTablePagination.rowsPerPageOption"
              values={{ rowsPerPage: itemsPerPageOption }}
              default="{rowsPerPage} rows"
            />
          )}
        </EuiContextMenuItem>
      )),
    [itemsPerPageOptions, itemsPerPage, onChangeItemsPerPage, closePopover]
  );

  const itemsPerPagePopover = (
    <EuiPopover
      button={button}
      isOpen={isPopoverOpen}
      closePopover={closePopover}
      panelPaddingSize="none"
      anchorPosition="upRight"
    >
      <EuiContextMenuPanel
        items={items}
        data-test-subj="tablePaginationRowOptions"
      />
    </EuiPopover>
  );

  return (
    <EuiFlexGroup
      justifyContent="spaceBetween"
      alignItems="center"
      responsive={false}
      wrap
      gutterSize="s"
      className="eui-xScroll"
    >
      <EuiFlexItem grow={false}>
        {showPerPageOptions && itemsPerPagePopover}
      </EuiFlexItem>

      <EuiFlexItem grow={false}>
        {itemsPerPage > 0 && (
          <EuiPagination
            pageCount={pageCount}
            activePage={activePage}
            onPageClick={onChangePage}
            {...rest}
          />
        )}
      </EuiFlexItem>
    </EuiFlexGroup>
  );
};
