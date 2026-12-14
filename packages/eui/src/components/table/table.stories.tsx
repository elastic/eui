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
  EuiTableRow,
  EuiTableRowCell,
} from './index';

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

export const DocumentationSorting: Story = {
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

export const Documentation: Story = {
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
