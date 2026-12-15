/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useRef, useEffect, useMemo, useState } from 'react';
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

import { EuiButtonIcon, EuiButton } from '../button';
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
  type EuiDataGridCellPopoverElementProps,
  type EuiDataGridColumn,
  type EuiDataGridStyle,
} from './data_grid_types';
import { EuiDataGrid } from './data_grid';
import { EuiScreenReaderOnly } from '../accessibility';
import { EuiCheckbox } from '../form';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiPanel } from '../panel';
import { EuiPopoverTitle } from '../popover';
import { EuiSpacer } from '../spacer';
import { EuiText } from '../text';
import { EuiDataGridToolbarControl } from './controls';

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

export const Basic: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'email' }];
    const data: Array<Record<string, string>> = [
      { name: 'Ada Lovelace', email: 'ada@example.com' },
      { name: 'Grace Hopper', email: 'grace@example.com' },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );

    return (
      <EuiDataGrid
        aria-label="Users"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Schemas: Story = {
  render: function Render() {
    const columns = [
      { id: 'name' },
      { id: 'amount', schema: 'currency' },
      { id: 'joined', schema: 'datetime' },
      { id: 'active', schema: 'boolean' },
      { id: 'franchise', schema: 'franchise' },
    ];
    const data: Array<Record<string, string>> = [
      {
        name: 'Ada Lovelace',
        amount: '1200',
        joined: '2024-03-19',
        active: 'true',
        franchise: 'Star Wars',
      },
      {
        name: 'Grace Hopper',
        amount: '950',
        joined: '2023-09-09',
        active: 'false',
        franchise: 'Star Trek',
      },
      {
        name: 'Alan Turing',
        amount: '1480',
        joined: '2024-02-05',
        active: 'true',
        franchise: 'Star Trek',
      },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );
    const [sortingColumns, setSortingColumns] = useState<
      Array<{ id: string; direction: 'asc' | 'desc' }>
    >([]);

    return (
      <EuiDataGrid
        aria-label="Members"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        inMemory={{ level: 'sorting' }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
        schemaDetectors={[
          {
            type: 'franchise',
            detector: (value) =>
              ['star trek', 'star wars'].includes(value.toLowerCase()) ? 1 : 0,
            comparator: (a, b, direction) => {
              if (a === b) return 0;
              const ascending = a < b ? -1 : 1;
              return direction === 'asc' ? ascending : ascending === 1 ? -1 : 1;
            },
            icon: 'starFill',
            sortTextAsc: 'Star Trek - Star Wars',
            sortTextDesc: 'Star Wars - Star Trek',
          },
        ]}
        sorting={{ columns: sortingColumns, onSort: setSortingColumns }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ColumnOptions: Story = {
  render: function Render() {
    const columns: EuiDataGridColumn[] = [
      {
        id: 'name',
        actions: false,
        displayAsText: 'Full name',
        initialWidth: 180,
        isResizable: false,
      },
      {
        id: 'email',
        actions: { showHide: false, showMoveLeft: false, showMoveRight: false },
        initialWidth: 240,
      },
      {
        id: 'role',
        actions: {
          additional: [
            { label: 'Filter by role', iconType: 'filter', onClick: () => {} },
          ],
        },
        isSortable: false,
      },
      {
        id: 'team',
        actions: { showHide: { label: 'Remove column', iconType: 'trash' } },
      },
    ];
    const data: Array<Record<string, string>> = [
      {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        role: 'Engineer',
        team: 'Analytics',
      },
      {
        name: 'Grace Hopper',
        email: 'grace@example.com',
        role: 'Admiral',
        team: 'Languages',
      },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );
    const [sortingColumns, setSortingColumns] = useState<
      Array<{ id: string; direction: 'asc' | 'desc' }>
    >([]);

    return (
      <EuiDataGrid
        aria-label="Team"
        columns={columns}
        columnVisibility={{
          canDragAndDropColumns: true,
          setVisibleColumns,
          visibleColumns,
        }}
        inMemory={{ level: 'sorting' }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
        sorting={{ columns: sortingColumns, onSort: setSortingColumns }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const InMemorySorting: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'amount' }];
    const data: Array<Record<string, string | number>> = [
      { name: 'Ada Lovelace', amount: 1200 },
      { name: 'Grace Hopper', amount: 950 },
      { name: 'Alan Turing', amount: 1480 },
      { name: 'Katherine Johnson', amount: 1105 },
      { name: 'Margaret Hamilton', amount: 870 },
      { name: 'Edsger Dijkstra', amount: 1320 },
      { name: 'Barbara Liskov', amount: 990 },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );
    const [sortingColumns, setSortingColumns] = useState<
      Array<{ id: string; direction: 'asc' | 'desc' }>
    >([]);
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });

    return (
      <EuiDataGrid
        aria-label="Payments"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        inMemory={{ level: 'sorting' }}
        pagination={{
          ...pagination,
          pageSizeOptions: [5, 10],
          onChangeItemsPerPage: (pageSize) =>
            setPagination({ pageIndex: 0, pageSize }),
          onChangePage: (pageIndex) =>
            setPagination({ ...pagination, pageIndex }),
        }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
        sorting={{ columns: sortingColumns, onSort: setSortingColumns }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const LeadingControls: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'email' }];
    const data: Array<Record<string, string>> = [
      { name: 'Ada Lovelace', email: 'ada@example.com' },
      { name: 'Grace Hopper', email: 'grace@example.com' },
      { name: 'Alan Turing', email: 'alan@example.com' },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );
    const [selected, setSelected] = useState<number[]>([]);

    return (
      <EuiDataGrid
        aria-label="Selectable users"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        leadingControlColumns={[
          {
            id: 'selection',
            width: 32,
            headerCellRender: () => (
              <EuiScreenReaderOnly>
                <span>Selection</span>
              </EuiScreenReaderOnly>
            ),
            rowCellRender: ({ rowIndex }) => (
              <EuiCheckbox
                aria-label={`Select ${data[rowIndex].name}`}
                checked={selected.includes(rowIndex)}
                id={`select-${rowIndex}`}
                onChange={() =>
                  setSelected(
                    selected.includes(rowIndex)
                      ? selected.filter((index) => index !== rowIndex)
                      : [...selected, rowIndex]
                  )
                }
              />
            ),
          },
        ]}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
        trailingControlColumns={[
          {
            id: 'actions',
            width: 40,
            headerCellRender: () => (
              <EuiScreenReaderOnly>
                <span>Actions</span>
              </EuiScreenReaderOnly>
            ),
            rowCellRender: ({ rowIndex }) => (
              <EuiButtonIcon
                aria-label={`Delete ${data[rowIndex].name}`}
                color="danger"
                iconType="trash"
              />
            ),
          },
        ]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ColumnCellActions: Story = {
  render: function Render() {
    const data: Array<Record<string, string>> = [
      { name: 'Ada Lovelace', email: 'ada@example.com' },
      { name: 'Grace Hopper', email: 'grace@example.com' },
    ];
    const columns: EuiDataGridColumn[] = [
      { id: 'name' },
      {
        id: 'email',
        cellActions: [
          ({ rowIndex, Component }) => (
            <Component
              aria-label="Copy email"
              iconType="copy"
              onClick={() =>
                navigator.clipboard.writeText(data[rowIndex].email)
              }
            >
              Copy email
            </Component>
          ),
          ({ rowIndex, Component }) => (
            <Component
              aria-label="Send email"
              iconType="mail"
              onClick={() => alert(`Email ${data[rowIndex].email}`)}
            >
              Send email
            </Component>
          ),
          ({ Component }) => (
            <Component
              aria-label="Add to contacts"
              iconType="plusCircle"
              onClick={() => alert('Added')}
            >
              Add to contacts
            </Component>
          ),
        ],
        visibleCellActions: 2,
      },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );

    return (
      <EuiDataGrid
        aria-label="Contacts"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CellPopover: Story = {
  render: function Render() {
    const columns = [
      { id: 'name', isExpandable: false },
      { id: 'bio', initialWidth: 300 },
    ];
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
        renderCellValue={({ rowIndex, columnId, isDetails }) =>
          isDetails
            ? `${data[rowIndex].name}: ${data[rowIndex][columnId]}`
            : data[rowIndex][columnId]
        }
        rowCount={data.length}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomCellPopover: Story = {
  render: function Render() {
    const columns: EuiDataGridColumn[] = [
      { id: 'name' },
      {
        id: 'bio',
        initialWidth: 300,
        cellActions: [
          ({ Component }) => (
            <Component iconType="copy" onClick={() => {}}>
              Copy bio
            </Component>
          ),
        ],
      },
    ];
    const data: Array<Record<string, string>> = [
      {
        name: 'Ada Lovelace',
        bio: 'Ada Lovelace wrote the first published algorithm intended for a machine.',
      },
      {
        name: 'Grace Hopper',
        bio: 'Grace Hopper led the team that developed COBOL.',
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
        renderCellPopover={(
          popoverProps: EuiDataGridCellPopoverElementProps
        ) => {
          const { cellActions, children, columnId, DefaultCellPopover } =
            popoverProps;

          if (columnId === 'name') {
            return <DefaultCellPopover {...popoverProps} />;
          }

          return (
            <>
              <EuiPopoverTitle>About</EuiPopoverTitle>
              <EuiText size="s">{children}</EuiText>
              {cellActions}
            </>
          );
        }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Toolbar: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'email' }];
    const data: Array<Record<string, string>> = [
      { name: 'Ada Lovelace', email: 'ada@example.com' },
      { name: 'Grace Hopper', email: 'grace@example.com' },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );

    return (
      <EuiDataGrid
        aria-label="Users"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        rowCount={data.length}
        toolbarVisibility={{
          additionalControls: {
            left: {
              prepend: (
                <EuiDataGridToolbarControl iconType="plusCircle">
                  New user
                </EuiDataGridToolbarControl>
              ),
              append: (
                <EuiDataGridToolbarControl iconType="download">
                  Export
                </EuiDataGridToolbarControl>
              ),
            },
            right: (
              <EuiButtonIcon
                aria-label="Refresh"
                iconType="refresh"
                size="xs"
              />
            ),
          },
          showColumnSelector: { allowReorder: false },
          showDisplaySelector: { allowRowHeight: false },
          showFullScreenSelector: false,
          showSortSelector: false,
        }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const GridStyle: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'amount' }];
    const data: Array<Record<string, string>> = [
      { name: 'Ada Lovelace', amount: '1200' },
      { name: 'Grace Hopper', amount: '950' },
      { name: 'Alan Turing', amount: '1480' },
      { name: 'Katherine Johnson', amount: '1105' },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );
    const gridStyle = useMemo<EuiDataGridStyle>(
      () => ({
        border: 'horizontal',
        cellPadding: 'l',
        fontSize: 's',
        footer: 'striped',
        header: 'underline',
        rowClasses: { 1: 'euiDataGridRow--marked' },
        rowHover: 'none',
        stickyFooter: false,
        stripes: true,
      }),
      []
    );

    return (
      <EuiDataGrid
        aria-label="Payments"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        gridStyle={gridStyle}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        renderFooterCellValue={({ columnId }) =>
          columnId === 'amount' ? 'Total: 4,735' : null
        }
        rowCount={data.length}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RowHeights: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'bio', initialWidth: 320 }];
    const data: Array<Record<string, string>> = [
      {
        name: 'Ada Lovelace',
        bio: 'Ada Lovelace wrote the first published algorithm intended for a machine. She worked with Charles Babbage on the Analytical Engine in the 1830s and 1840s.',
      },
      {
        name: 'Grace Hopper',
        bio: 'Grace Hopper led the team that developed COBOL. She also popularized machine-independent programming languages.',
      },
      {
        name: 'Alan Turing',
        bio: 'Alan Turing formalized the concepts of algorithm and computation with the Turing machine.',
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
        rowHeightsOptions={{
          defaultHeight: { lineCount: 2 },
          rowHeights: { 1: 'auto', 2: { lineCount: 3 } },
        }}
        toolbarVisibility={{ showDisplaySelector: { allowRowHeight: false } }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ContainerHeight: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'email' }, { id: 'account' }];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );

    return (
      <EuiDataGrid
        aria-label="Many rows"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        height={300}
        renderCellValue={({ rowIndex, columnId }) =>
          `${columnId} ${rowIndex + 1}`
        }
        rowCount={1000}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ContainerConstraints: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'email' }, { id: 'account' }];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );

    return (
      <EuiFlexGroup>
        <EuiFlexItem grow={false} style={{ minWidth: 120 }}>
          <EuiPanel color="subdued">Sidebar</EuiPanel>
        </EuiFlexItem>
        <EuiFlexItem style={{ minWidth: 0 }}>
          <EuiPanel
            hasBorder
            paddingSize="none"
            style={{ blockSize: 300, overflow: 'hidden' }}
          >
            <EuiDataGrid
              aria-label="Constrained by its container"
              columns={columns}
              columnVisibility={{ visibleColumns, setVisibleColumns }}
              renderCellValue={({ rowIndex, columnId }) =>
                `${columnId} ${rowIndex + 1}`
              }
              rowCount={1000}
            />
          </EuiPanel>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RefMethods: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'email' }];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );
    const gridRef = useRef<EuiDataGridRefProps | null>(null);

    return (
      <>
        <EuiFlexGroup gutterSize="s" responsive={false} wrap>
          <EuiButton
            size="s"
            onClick={() => gridRef.current?.scrollToItem?.({ rowIndex: 49 })}
          >
            Scroll to row 50
          </EuiButton>
          <EuiButton
            size="s"
            onClick={() =>
              gridRef.current?.setFocusedCell({ rowIndex: 2, colIndex: 1 })
            }
          >
            Focus a cell
          </EuiButton>
          <EuiButton
            size="s"
            onClick={() =>
              gridRef.current?.openCellPopover({ rowIndex: 1, colIndex: 0 })
            }
          >
            Open a popover
          </EuiButton>
          <EuiButton
            size="s"
            onClick={() => gridRef.current?.setIsFullScreen(true)}
          >
            Full screen
          </EuiButton>
        </EuiFlexGroup>
        <EuiSpacer size="m" />
        <EuiDataGrid
          ref={gridRef}
          aria-label="Grid with ref methods"
          columns={columns}
          columnVisibility={{ visibleColumns, setVisibleColumns }}
          height={300}
          renderCellValue={({ rowIndex, columnId }) =>
            `${columnId} ${rowIndex + 1}`
          }
          rowCount={100}
        />
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomBody: Story = {
  render: function Render() {
    const columns = [{ id: 'name' }, { id: 'email' }];
    const data: Array<Record<string, string>> = [
      { name: 'Ada Lovelace', email: 'ada@example.com' },
      { name: 'Grace Hopper', email: 'grace@example.com' },
      { name: 'Alan Turing', email: 'alan@example.com' },
    ];
    const [visibleColumns, setVisibleColumns] = useState(
      columns.map(({ id }) => id)
    );

    return (
      <EuiDataGrid
        aria-label="Users"
        columns={columns}
        columnVisibility={{ visibleColumns, setVisibleColumns }}
        renderCellValue={({ rowIndex, columnId }) => data[rowIndex][columnId]}
        renderCustomGridBody={({
          Cell,
          footerRow,
          headerRow,
          visibleColumns: columnsToRender,
          visibleRowData,
        }) => (
          <>
            {headerRow}
            {data
              .slice(visibleRowData.startRow, visibleRowData.endRow)
              .map((_, rowIndex) => (
                <div
                  key={rowIndex}
                  role="row"
                  style={{ display: 'flex', inlineSize: 'fit-content' }}
                >
                  {columnsToRender.map((column, colIndex) => (
                    <Cell
                      key={column.id}
                      colIndex={colIndex}
                      visibleRowIndex={rowIndex}
                    />
                  ))}
                </div>
              ))}
            {footerRow}
          </>
        )}
        rowCount={data.length}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
