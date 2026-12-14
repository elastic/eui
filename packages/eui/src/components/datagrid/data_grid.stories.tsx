/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useRef, useEffect, useState } from 'react';
import { css } from '@emotion/react';
import type { Meta, StoryObj, ReactRenderer } from '@storybook/react-vite';
import type { StoryContext } from 'storybook/internal/csf';
import { expect, fireEvent, waitFor } from 'storybook/test';
import { action } from 'storybook/actions';

import { within } from '../../../.storybook/test';
import { enableFunctionToggleControls } from '../../../.storybook/utils';
import {
  playDecorator,
  VRT_SELECTORS,
  VRT_VARIANT_ATTRIBUTE,
} from '../../../.storybook/vrt';

import { EuiButtonIcon } from '../button';
import { EuiIconTip, EuiToolTip } from '../tool_tip';

import {
  StatefulDataGrid,
  defaultStorybookArgs,
  raw_data,
} from './data_grid.stories.utils';
import {
  EuiDataGridRefProps,
  type EuiDataGridColumnCellActionProps,
  type EuiDataGridProps,
} from './data_grid_types';
import { EuiDataGrid } from './data_grid';

const meta: Meta<EuiDataGridProps> = {
  title: 'Tabular Content/EuiDataGrid',
  component: EuiDataGrid,
  parameters: {
    codeSnippet: {
      // TODO: enable once render functions are supported
      skip: true,
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  argTypes: {
    width: { control: 'text' },
    height: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<EuiDataGridProps>;

export const Playground: Story = {
  args: defaultStorybookArgs,
  render: (args: EuiDataGridProps) => <StatefulDataGrid {...args} />,
};
enableFunctionToggleControls<EuiDataGridProps>(Playground, [
  'onColumnResize',
  'onFullScreenChange',
]);

const documentationColumns = [{ id: 'name' }, { id: 'email' }];
const documentationData: Array<Record<string, string>> = [
  { name: 'Ada Lovelace', email: 'ada@example.com' },
  { name: 'Grace Hopper', email: 'grace@example.com' },
];

const DocumentationGrid = () => {
  const [visibleColumns, setVisibleColumns] = useState(
    documentationColumns.map(({ id }) => id)
  );

  return (
    <EuiDataGrid
      aria-label="Users"
      columns={documentationColumns}
      columnVisibility={{ visibleColumns, setVisibleColumns }}
      rowCount={documentationData.length}
      renderCellValue={({ rowIndex, columnId }) =>
        documentationData[rowIndex][columnId]
      }
    />
  );
};

export const Documentation: Story = {
  parameters: {
    codeSnippet: {
      snippet: `const columns = [{ id: 'name' }, { id: 'email' }];
const data = [
  { name: 'Ada Lovelace', email: 'ada@example.com' },
  { name: 'Grace Hopper', email: 'grace@example.com' },
];
const [visibleColumns, setVisibleColumns] = useState(
  columns.map(({ id }) => id)
);

<EuiDataGrid
  aria-label="Users"
  columns={columns}
  columnVisibility={{ visibleColumns, setVisibleColumns }}
  rowCount={data.length}
  renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
/>`,
    },
    vrt: { skip: true },
  },
  render: () => <DocumentationGrid />,
};

export const DocumentationInMemory: Story = {
  render: function Render(_args: EuiDataGridProps) {
    const columns = [{ id: 'name' }, { id: 'amount' }];
    const data: Array<Record<string, string | number>> = [
      { name: 'Ada Lovelace', amount: 1200 },
      { name: 'Grace Hopper', amount: 950 },
      { name: 'Alan Turing', amount: 1480 },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );
    const [sortingColumns, setSortingColumns] = useState<
      Array<{ id: string; direction: 'asc' | 'desc' }>
    >([]);

    return (
      <EuiDataGrid
        aria-label="Payments"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        inMemory={{ level: 'sorting' }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
        sorting={{ columns: sortingColumns, onSort: setSortingColumns }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DocumentationCellPopover: Story = {
  render: function Render(_args: EuiDataGridProps) {
    const columns = [{ id: 'name' }, { id: 'bio', initialWidth: 300 }];
    const data: Array<Record<string, string>> = [
      {
        name: 'Ada Lovelace',
        bio: 'Ada Lovelace wrote the first published algorithm intended for a machine. She worked with Charles Babbage on the Analytical Engine in the 1830s and 1840s.',
      },
      {
        name: 'Grace Hopper',
        bio: 'Grace Hopper led the team that developed COBOL. She also popularized the idea of machine-independent programming languages.',
      },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );

    return (
      <EuiDataGrid
        aria-label="People"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Virtualization: Story = {
  parameters: {
    controls: { include: ['width', 'height', 'virtualizationOptions'] },
  },
  args: {
    ...defaultStorybookArgs,
    width: '300px',
    height: '300px',
    virtualizationOptions: {
      onScroll: action('onScroll'),
    },
  },
  render: (args: EuiDataGridProps) => <StatefulDataGrid {...args} />,
};

const CustomHeaderCell = ({
  title,
  tooltipAnchorType = 'button',
}: {
  title: string;
  tooltipAnchorType?: 'button' | 'icon';
}) => (
  <>
    <span>{title}</span>
    {tooltipAnchorType === 'icon' ? (
      <EuiIconTip
        type="question"
        content="tooltip content"
        anchorProps={{
          css: ({ euiTheme }) => css`
            margin-inline-start: ${euiTheme.size.s};
          `,
        }}
      />
    ) : (
      <EuiToolTip content="tooltip content">
        <EuiButtonIcon
          iconType="question"
          aria-label="Additional information"
          color="text"
        />
      </EuiToolTip>
    )}
  </>
);

export const CustomHeaderContent: Story = {
  parameters: {
    controls: {
      include: ['columns', 'rowCount'],
    },
  },
  args: {
    ...defaultStorybookArgs,
    columns: [
      {
        id: 'name',
        displayAsText: 'Name',
        display: <CustomHeaderCell title="Name" />,
        defaultSortDirection: 'asc' as const,
        cellActions: [
          ({ rowIndex, Component }: EuiDataGridColumnCellActionProps) => {
            const data = raw_data;
            const value = data[rowIndex].name.raw;
            return (
              <Component
                onClick={() => alert(`Hi ${value}`)}
                iconType="heart"
                aria-label={`Say hi to ${value}!`}
              >
                Say hi
              </Component>
            );
          },
        ],
      },
      {
        id: 'email',
        display: <CustomHeaderCell title="Email" tooltipAnchorType="icon" />,
        initialWidth: 130,
        cellActions: [
          ({ rowIndex, Component }: EuiDataGridColumnCellActionProps) => {
            const data = raw_data;
            const value = data[rowIndex].email.raw;
            return (
              <Component
                onClick={() => alert(value)}
                iconType="mail"
                aria-label={`Send email to ${value}`}
              >
                Send email
              </Component>
            );
          },
        ],
      },
      ...[...defaultStorybookArgs.columns].slice(2),
    ],
  },
  render: (args: EuiDataGridProps) => <StatefulDataGrid {...args} />,
};

export const DraggableColumns: Story = {
  parameters: {
    controls: { include: ['columns', 'columnVisibility'] },
  },
  args: {
    ...defaultStorybookArgs,
    columnVisibility: {
      ...defaultStorybookArgs.columnVisibility,
      canDragAndDropColumns: true,
    },
    columns: defaultStorybookArgs.columns.map((column) =>
      column.id === 'location'
        ? { ...column, display: <CustomHeaderCell title="Location" /> }
        : column
    ),
  },
  render: (args: EuiDataGridProps) => <StatefulDataGrid {...args} />,
  play: async ({ canvasElement }: StoryContext<ReactRenderer>) => {
    const canvas = within(canvasElement);

    await waitFor(async () => {
      expect(
        canvas.getByTestSubject('dataGridHeaderCell-name')
      ).toBeInTheDocument();
    });

    await fireEvent.focus(canvas.getByTestSubject('dataGridHeaderCell-name'));
  },
};

/**
 * VRT only
 */

export const CellActions: Story = {
  tags: ['vrt-only'],
  args: defaultStorybookArgs,
  render: function Render() {
    const dataGridRef = useRef<EuiDataGridRefProps | null>(null);

    useEffect(() => {
      dataGridRef.current?.setFocusedCell({ rowIndex: 2, colIndex: 2 });
    }, []);

    return <EuiDataGrid {...defaultStorybookArgs} ref={dataGridRef} />;
  },
};

export const CellExpansionPopover: Story = {
  tags: ['vrt-only'],
  args: defaultStorybookArgs,
  render: function Render() {
    const dataGridRef = useRef<EuiDataGridRefProps | null>(null);

    useEffect(() => {
      dataGridRef.current?.openCellPopover({ rowIndex: 1, colIndex: 1 });
    }, []);

    return <EuiDataGrid {...defaultStorybookArgs} ref={dataGridRef} />;
  },
  play: playDecorator(async ({ canvasElement }) => {
    await within(canvasElement).waitForEuiPopoverVisible();
  }),
};

export const ColumnActions: Story = {
  tags: ['vrt-only'],
  args: defaultStorybookArgs,
  render: () => (
    <StatefulDataGrid
      {...defaultStorybookArgs}
      // Should correctly affect the actions button size
      gridStyle={{ fontSize: 's', cellPadding: 's' }}
    />
  ),
  play: async ({ canvasElement }: StoryContext<ReactRenderer>) => {
    const canvas = within(canvasElement);
    await canvas.waitForAndClick('dataGridHeaderCellActionButton-account');
    await canvas.waitForEuiPopoverVisible();
  },
};

export const VisibleColumns: Story = {
  tags: ['vrt-only'],
  args: {
    ...defaultStorybookArgs,
    columnVisibility: {
      // `visibleColumns` has a different order than `columns` - `visibleColumns` determines the order
      visibleColumns: ['date', 'name', 'email', 'location'],
      setVisibleColumns: action('setVisibleColumns'),
    },
    // `columns` contains duplicates - only the first occurrence is used
    columns: [
      { id: 'name', displayAsText: 'Name' },
      { id: 'email', displayAsText: 'Email' },
      { id: 'location', displayAsText: 'Location' },
      { id: 'name', displayAsText: 'Name (duplicate)' },
      { id: 'email', displayAsText: 'Email (duplicate)' },
      { id: 'account', displayAsText: 'Account' },
      { id: 'date', displayAsText: 'Date' },
    ],
  },
  render: (args: EuiDataGridProps) => <StatefulDataGrid {...args} />,
  play: playDecorator(async ({ canvasElement }) => {
    // Column selector is hidden below 479px
    if (
      canvasElement.ownerDocument.documentElement.getAttribute(
        VRT_VARIANT_ATTRIBUTE
      ) === 'mobile'
    ) {
      return;
    }

    const canvas = within(canvasElement);
    await canvas.waitForAndClick('dataGridColumnSelectorButton');
    await canvas.waitForEuiPopoverVisible();
  }),
};

export const HeaderVisibility: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: { include: ['toolbarVisibility', 'headerVisibility'] },
  },
  args: {
    ...defaultStorybookArgs,
    rowCount: 5,
    headerVisibility: false,
    toolbarVisibility: false,
  },
  render: (args: EuiDataGridProps) => <StatefulDataGrid {...args} />,
};
