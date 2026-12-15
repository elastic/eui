/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  EuiTableBody,
  EuiTableFooter,
  EuiTableFooterCell,
  EuiTableHeader,
  EuiTableHeaderCell,
  EuiTableHeaderCellCheckbox,
  EuiTableHeaderMobile,
  EuiTablePagination,
  EuiTableRow,
  EuiTableRowCell,
  EuiTableRowCellCheckbox,
  EuiTableSortMobile,
} from './index';
import { EuiButtonIcon } from '../button';
import { EuiCheckbox } from '../form';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiHealth } from '../health';
import { EuiToolTip } from '../tool_tip';

import { EuiTable, EuiTableProps } from './table';

const meta: Meta<EuiTableProps> = {
  title: 'Tabular Content/EuiTable/EuiTable',
  component: EuiTable,
  args: {
    responsiveBreakpoint: 'm',
    tableLayout: 'fixed',
    compressed: false, // TODO: Where is this prop even used, and why isn't this documented?
    hasBackground: true,
  },
};

export default meta;
type Story = StoryObj<EuiTableProps>;

export const Playground: Story = {
  argTypes: {
    responsiveBreakpoint: {
      control: 'select',
      options: ['xs', 's', 'm', 'l', 'xl', true, false],
    },
  },
  render: ({ ...args }) => (
    <EuiTable {...args}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Column 1</EuiTableHeaderCell>
        <EuiTableHeaderCell>Column 2</EuiTableHeaderCell>
        <EuiTableHeaderCell>
          Long text that will truncate, because header cells default to that
        </EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        {Array.from({ length: 20 }, (_, i) => (
          <EuiTableRow key={i}>
            {Array.from({ length: 3 }, (_, j) => (
              <EuiTableRowCell key={`${i}_${j}`}>
                {j === 2 ? (
                  'Long text that will change width when table layout is set to auto'
                ) : (
                  <>
                    Row {i + 1}, Cell {j + 1}
                  </>
                )}
              </EuiTableRowCell>
            ))}
          </EuiTableRow>
        ))}
      </EuiTableBody>
      <EuiTableFooter>
        <EuiTableFooterCell>Total: 20</EuiTableFooterCell>
        <EuiTableFooterCell>Total: 20</EuiTableFooterCell>
        <EuiTableFooterCell>
          Long text that will truncate, because footer cells default to that
        </EuiTableFooterCell>
      </EuiTableFooter>
    </EuiTable>
  ),
};

export const WithoutBackground: Story = {
  ...Playground,
  tags: ['vrt-only'],
  args: {
    ...Playground.args,
    hasBackground: false,
  },
};

export const Sorting: Story = {
  render: function Render() {
    const items = [
      { name: 'notes.txt', size: 12 },
      { name: 'report.pdf', size: 2048 },
      { name: 'photo.png', size: 512 },
    ];
    const [sortAscending, setSortAscending] = useState(true);
    const sortedItems = [...items].sort((a, b) =>
      sortAscending ? a.size - b.size : b.size - a.size
    );

    return (
      <EuiTable>
        <EuiTableHeader>
          <EuiTableHeaderCell
            isSorted
            isSortAscending={sortAscending}
            onSort={() => setSortAscending(!sortAscending)}
          >
            Name
          </EuiTableHeaderCell>
          <EuiTableHeaderCell align="right">Size (KB)</EuiTableHeaderCell>
        </EuiTableHeader>
        <EuiTableBody>
          {sortedItems.map((item) => (
            <EuiTableRow key={item.name}>
              <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
                {item.name}
              </EuiTableRowCell>
              <EuiTableRowCell
                align="right"
                mobileOptions={{ header: 'Size (KB)' }}
              >
                {item.size}
              </EuiTableRowCell>
            </EuiTableRow>
          ))}
        </EuiTableBody>
      </EuiTable>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Basic: Story = {
  args: { compressed: false, hasBackground: true },
  argTypes: {
    compressed: { control: 'boolean' },
    hasBackground: { control: 'boolean' },
  },
  render: ({ compressed, hasBackground }: EuiTableProps) => (
    <EuiTable compressed={compressed} hasBackground={hasBackground}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell align="right">Size</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow>
          <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
            report.pdf
          </EuiTableRowCell>
          <EuiTableRowCell align="right" mobileOptions={{ header: 'Size' }}>
            2 MB
          </EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
            notes.txt
          </EuiTableRowCell>
          <EuiTableRowCell align="right" mobileOptions={{ header: 'Size' }}>
            12 KB
          </EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const Selection: Story = {
  render: function Render() {
    const items = [
      { id: '1', name: 'notes.txt' },
      { id: '2', name: 'report.pdf' },
      { id: '3', name: 'photo.png' },
    ];
    const [selectedIds, setSelectedIds] = useState(['1']);
    const allSelected = selectedIds.length === items.length;

    return (
      <EuiTable>
        <EuiTableHeader>
          <EuiTableHeaderCellCheckbox>
            <EuiCheckbox
              id="select-all-rows"
              aria-label="Select all rows"
              checked={allSelected}
              onChange={() =>
                setSelectedIds(allSelected ? [] : items.map(({ id }) => id))
              }
            />
          </EuiTableHeaderCellCheckbox>
          <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        </EuiTableHeader>
        <EuiTableBody>
          {items.map((item) => {
            const isSelected = selectedIds.includes(item.id);

            return (
              <EuiTableRow key={item.id} hasSelection isSelected={isSelected}>
                <EuiTableRowCellCheckbox>
                  <EuiCheckbox
                    id={`select-row-${item.id}`}
                    aria-label={`Select ${item.name}`}
                    checked={isSelected}
                    onChange={() =>
                      setSelectedIds(
                        isSelected
                          ? selectedIds.filter((id) => id !== item.id)
                          : [...selectedIds, item.id]
                      )
                    }
                  />
                </EuiTableRowCellCheckbox>
                <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
                  {item.name}
                </EuiTableRowCell>
              </EuiTableRow>
            );
          })}
        </EuiTableBody>
      </EuiTable>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RowActions: Story = {
  render: () => (
    <EuiTable>
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell align="right">Actions</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow hasActions>
          <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
            report.pdf
          </EuiTableRowCell>
          <EuiTableRowCell
            hasActions
            align="right"
            mobileOptions={{ header: 'Actions' }}
          >
            <EuiToolTip content="Delete report.pdf" disableScreenReaderOutput>
              <EuiButtonIcon iconType="trash" aria-label="Delete report.pdf" />
            </EuiToolTip>
          </EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow hasActions>
          <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
            notes.txt
          </EuiTableRowCell>
          <EuiTableRowCell
            hasActions
            align="right"
            mobileOptions={{ header: 'Actions' }}
          >
            <EuiToolTip content="Delete notes.txt" disableScreenReaderOutput>
              <EuiButtonIcon iconType="trash" aria-label="Delete notes.txt" />
            </EuiToolTip>
          </EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const Pagination: Story = {
  render: function Render() {
    const files = Array.from({ length: 23 }, (_, i) => `file-${i + 1}.txt`);
    const [activePage, setActivePage] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const pageCount = Math.ceil(files.length / itemsPerPage);
    const visibleFiles = files.slice(
      activePage * itemsPerPage,
      (activePage + 1) * itemsPerPage
    );

    return (
      <EuiFlexGroup direction="column" gutterSize="m" responsive={false}>
        <EuiFlexItem>
          <EuiTable id="paginated-table">
            <EuiTableHeader>
              <EuiTableHeaderCell>Name</EuiTableHeaderCell>
            </EuiTableHeader>
            <EuiTableBody>
              {visibleFiles.map((file) => (
                <EuiTableRow key={file}>
                  <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
                    {file}
                  </EuiTableRowCell>
                </EuiTableRow>
              ))}
            </EuiTableBody>
          </EuiTable>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiTablePagination
            aria-controls="paginated-table"
            aria-label="Files table pagination"
            activePage={activePage}
            pageCount={pageCount}
            onChangePage={setActivePage}
            itemsPerPage={itemsPerPage}
            itemsPerPageOptions={[5, 10, 20]}
            onChangeItemsPerPage={(value) => {
              setItemsPerPage(value);
              setActivePage(0);
            }}
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const StickyHeader: Story = {
  args: { stickyHeader: true },
  argTypes: { stickyHeader: { control: 'boolean' } },
  render: ({ stickyHeader }: EuiTableProps) => (
    <EuiTable stickyHeader={stickyHeader}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell>Owner</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        {Array.from({ length: 30 }, (_, i) => (
          <EuiTableRow key={i}>
            <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
              file-{i + 1}.txt
            </EuiTableRowCell>
            <EuiTableRowCell mobileOptions={{ header: 'Owner' }}>
              Team {(i % 3) + 1}
            </EuiTableRowCell>
          </EuiTableRow>
        ))}
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const StickyScrollbar: Story = {
  args: { stickyScrollbar: true },
  argTypes: { stickyScrollbar: { control: 'boolean' } },
  render: ({ stickyScrollbar }: EuiTableProps) => (
    <EuiTable
      scrollableInline
      stickyScrollbar={stickyScrollbar}
      tableLayout="auto"
    >
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell>Description</EuiTableHeaderCell>
        <EuiTableHeaderCell>Path</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        {Array.from({ length: 30 }, (_, i) => (
          <EuiTableRow key={i}>
            <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
              file-{i + 1}.txt
            </EuiTableRowCell>
            <EuiTableRowCell mobileOptions={{ header: 'Description' }}>
              A long description that makes the table wider than its container
              so that it has to scroll horizontally
            </EuiTableRowCell>
            <EuiTableRowCell mobileOptions={{ header: 'Path' }}>
              /var/lib/storage/projects/documents/archive/2024/file-{i + 1}.txt
            </EuiTableRowCell>
          </EuiTableRow>
        ))}
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const MobileHeaders: Story = {
  render: function Render() {
    const [sortAscending, setSortAscending] = useState(true);

    return (
      <EuiFlexGroup direction="column" gutterSize="s" responsive={false}>
        <EuiFlexItem>
          <EuiTableHeaderMobile responsiveBreakpoint>
            <EuiTableSortMobile
              items={[
                {
                  name: 'Name',
                  key: 'name',
                  isSorted: true,
                  isSortAscending: sortAscending,
                  onSort: () => setSortAscending(!sortAscending),
                },
              ]}
            />
          </EuiTableHeaderMobile>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiTable responsiveBreakpoint>
            <EuiTableHeader>
              <EuiTableHeaderCell>Name</EuiTableHeaderCell>
              <EuiTableHeaderCell>Size</EuiTableHeaderCell>
            </EuiTableHeader>
            <EuiTableBody>
              {['notes.txt', 'report.pdf']
                .sort((a, b) =>
                  sortAscending ? a.localeCompare(b) : b.localeCompare(a)
                )
                .map((name) => (
                  <EuiTableRow key={name}>
                    <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
                      {name}
                    </EuiTableRowCell>
                    <EuiTableRowCell mobileOptions={{ header: 'Size' }}>
                      12 KB
                    </EuiTableRowCell>
                  </EuiTableRow>
                ))}
            </EuiTableBody>
          </EuiTable>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ResponsiveBreakpoint: Story = {
  args: { responsiveBreakpoint: 'l' },
  argTypes: {
    responsiveBreakpoint: {
      control: 'select',
      options: ['xs', 's', 'm', 'l', 'xl', true, false],
    },
  },
  render: ({ responsiveBreakpoint }: EuiTableProps) => (
    <EuiTable responsiveBreakpoint={responsiveBreakpoint}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell>Size</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow>
          <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
            report.pdf
          </EuiTableRowCell>
          <EuiTableRowCell mobileOptions={{ header: 'Size' }}>
            2 MB
          </EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
            notes.txt
          </EuiTableRowCell>
          <EuiTableRowCell mobileOptions={{ header: 'Size' }}>
            12 KB
          </EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const CellContent: Story = {
  render: () => (
    <EuiTable>
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell>Description</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow>
          <EuiTableRowCell mobileOptions={{ header: 'Name' }}>
            report.pdf
          </EuiTableRowCell>
          <EuiTableRowCell
            mobileOptions={{ header: 'Description' }}
            truncateText={{ lines: 2 }}
          >
            A very long description that is cut off after two lines when it does
            not fit inside the cell, so the row keeps a predictable height no
            matter how much text it holds.
          </EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const ColumnSizedToContent: Story = {
  render: (_args: EuiTableProps) => (
    <EuiTable scrollableInline tableLayout="auto" responsiveBreakpoint={false}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell>Status</EuiTableHeaderCell>
        <EuiTableHeaderCell width="5em" align="right">
          Orders
        </EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow>
          <EuiTableRowCell>Lisa Nguyen</EuiTableRowCell>
          <EuiTableRowCell>
            <EuiHealth color="success">Active</EuiHealth>
          </EuiTableRowCell>
          <EuiTableRowCell width="5em" align="right">
            3
          </EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell>Ben Park</EuiTableRowCell>
          <EuiTableRowCell>
            <EuiHealth color="danger">Inactive</EuiHealth>
          </EuiTableRowCell>
          <EuiTableRowCell width="5em" align="right">
            12
          </EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const ColumnTooNarrow: Story = {
  render: (_args: EuiTableProps) => (
    <EuiTable scrollableInline tableLayout="auto" responsiveBreakpoint={false}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Name</EuiTableHeaderCell>
        <EuiTableHeaderCell>Status</EuiTableHeaderCell>
        <EuiTableHeaderCell width="3em" maxWidth="3em" align="right">
          Orders
        </EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow>
          <EuiTableRowCell>Lisa Nguyen</EuiTableRowCell>
          <EuiTableRowCell>
            <EuiHealth color="success">Active</EuiHealth>
          </EuiTableRowCell>
          <EuiTableRowCell width="3em" maxWidth="3em" align="right">
            3
          </EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell>Ben Park</EuiTableRowCell>
          <EuiTableRowCell>
            <EuiHealth color="danger">Inactive</EuiHealth>
          </EuiTableRowCell>
          <EuiTableRowCell width="3em" maxWidth="3em" align="right">
            12
          </EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const RightAlignedNumbers: Story = {
  render: (_args: EuiTableProps) => (
    <EuiTable scrollableInline tableLayout="auto" responsiveBreakpoint={false}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Item</EuiTableHeaderCell>
        <EuiTableHeaderCell align="right">Revenue</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow>
          <EuiTableRowCell>Project A</EuiTableRowCell>
          <EuiTableRowCell align="right">1,234.56</EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell>Project B</EuiTableRowCell>
          <EuiTableRowCell align="right">89.90</EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell>Project C</EuiTableRowCell>
          <EuiTableRowCell align="right">502.00</EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};

export const LeftAlignedNumbers: Story = {
  render: (_args: EuiTableProps) => (
    <EuiTable scrollableInline tableLayout="auto" responsiveBreakpoint={false}>
      <EuiTableHeader>
        <EuiTableHeaderCell>Item</EuiTableHeaderCell>
        <EuiTableHeaderCell>Revenue</EuiTableHeaderCell>
      </EuiTableHeader>
      <EuiTableBody>
        <EuiTableRow>
          <EuiTableRowCell>Project A</EuiTableRowCell>
          <EuiTableRowCell>1,234.56</EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell>Project B</EuiTableRowCell>
          <EuiTableRowCell>89.90</EuiTableRowCell>
        </EuiTableRow>
        <EuiTableRow>
          <EuiTableRowCell>Project C</EuiTableRowCell>
          <EuiTableRowCell>502.00</EuiTableRowCell>
        </EuiTableRow>
      </EuiTableBody>
    </EuiTable>
  ),
  parameters: { vrt: { skip: true } },
};
