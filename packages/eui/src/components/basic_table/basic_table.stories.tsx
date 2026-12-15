/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useCallback, useEffect, useState } from 'react';
import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';
import { faker } from '@faker-js/faker';
import { moveStorybookControlsToCategory } from '../../../.storybook/utils';

import { useEuiTheme } from '../../services';
import { EuiLink } from '../link';
import { EuiHealth } from '../health';

import type {
  CriteriaWithPagination,
  EuiBasicTableColumn,
} from './basic_table';
import { EuiBasicTable, EuiBasicTableProps } from './basic_table';
import { EuiIcon } from '../icon';
import { Pagination } from './pagination_bar';
import { useEuiBasicTablePanelProps } from './use_panel_props';
import { EuiButtonIcon } from '../button';
import { EuiToolTip } from '../tool_tip';
import { EuiText } from '../text';

// Set static seed so that the generated faker data is consistent between page loads
faker.seed(8_02_2010);

const meta: Meta<EuiBasicTableProps<User>> = {
  title: 'Tabular Content/EuiBasicTable',
  // @ts-ignore complex
  component: EuiBasicTable,
  argTypes: {
    noItemsMessage: { control: 'text' },
  },
  args: {
    error: '',
    loading: false,
    // Inherited from EuiTable
    responsiveBreakpoint: 'm',
    tableLayout: 'fixed',
    hasBackground: true,
    // set up for easier testing/QA
    cellProps: {
      'data-test-subj': `basic-table-cell`,
    },
    rowProps: {
      'data-test-subj': `basic-table-row`,
    },
    noItemsMessage: '',
    scrollableInline: false,
    stickyScrollbar: false,
    panelled: false,
  },
};
moveStorybookControlsToCategory(
  meta,
  ['responsiveBreakpoint', 'tableLayout', 'hasBackground', 'scrollableInline'],
  'EuiTable props'
);

export default meta;
type Story = StoryObj<EuiBasicTableProps<User>>;

type User = {
  id: number;
  firstName: string | null | undefined;
  lastName: string;
  online: boolean;
  location: {
    city: string;
    country: string;
  };
};

const users: User[] = [];

for (let i = 0; i < 15; i++) {
  users.push({
    id: i + 1,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    online: i === 0 ? true : faker.datatype.boolean(),
    location: {
      city: faker.location.city(),
      country: faker.location.country(),
    },
  });
}

const columns: Array<EuiBasicTableColumn<User>> = [
  {
    field: 'firstName',
    name: 'First Name',
    sortable: true,
    truncateText: true,
    mobileOptions: {
      render: (user: User) => (
        <span>
          {user.firstName} {user.lastName}
        </span>
      ),
      header: false,
      truncateText: false,
      enlarge: true,
      width: '100%',
    },
  },
  {
    field: 'lastName',
    name: 'Last Name',
    truncateText: true,
    sortable: true,
    mobileOptions: {
      show: false,
    },
  },
  {
    field: 'location',
    name: 'Location',
    nameTooltip: {
      content: 'The city and country in which this person resides',
    },
    truncateText: true,
    textOnly: true,
    render: (location: User['location']) => {
      return `${location.city}, ${location.country}`;
    },
  },
  {
    field: 'online',
    name: 'Online',
    dataType: 'boolean',
    nameTooltip: {
      content: 'Current online status',
    },
    render: (online: User['online']) => {
      const color = online ? 'success' : 'danger';
      const label = online ? 'Online' : 'Offline';
      return <EuiHealth color={color}>{label}</EuiHealth>;
    },
    sortable: true,
    mobileOptions: {
      show: false,
    },
  },
  {
    name: 'Actions',
    actions: [
      {
        name: 'User profile',
        description: ({ firstName, lastName }) =>
          `Visit ${firstName} ${lastName}'s profile`,
        icon: 'link',
        color: 'primary',
        type: 'icon',
        enabled: ({ online }) => !!online,
        href: ({ id }) => `${window.location.href}?id=${id}`,
        target: '_self',
        'data-test-subj': 'action-outboundlink',
      },
      {
        name: 'Clone',
        description: 'Clone this user',
        icon: 'copy',
        type: 'icon',
        onClick: () => {},
        'data-test-subj': 'action-clone',
      },
      {
        name: (user: User) => (user.id ? 'Delete' : 'Remove'),
        description: ({ firstName, lastName }) =>
          `Delete ${firstName} ${lastName}`,
        icon: 'trash',
        color: 'danger',
        type: 'icon',
        onClick: () => {},
        isPrimary: true,
        'data-test-subj': ({ id }) => `action-delete-${id}`,
      },
      {
        name: 'Edit',
        isPrimary: true,
        available: ({ online }) => !online,
        enabled: ({ online }) => !!online,
        description: 'Edit this user',
        icon: 'pencil',
        type: 'icon',
        onClick: () => {},
        'data-test-subj': 'action-edit',
      },
      {
        name: 'Share',
        isPrimary: true,
        description: 'Share this user',
        icon: 'share',
        type: 'icon',
        onClick: () => {},
        'data-test-subj': 'action-share',
      },
    ],
  },
  {
    name: 'Custom actions',
    actions: [
      {
        render: () => (
          <EuiLink onClick={() => {}} color="danger">
            Delete
          </EuiLink>
        ),
        showOnHover: true,
      },
      {
        render: () => <EuiLink onClick={() => {}}>Edit</EuiLink>,
      },
    ],
  },
];

const initialPageSize = 3;

export const Playground: Story = {
  args: {
    tableCaption: 'EuiBasicTable playground',
    items: users,
    itemId: 'id',
    rowHeader: 'firstName',
    columns,
    itemIdToExpandedRowMap: {},
    pagination: {
      pageIndex: 0,
      totalItemCount: 5,
      pageSize: initialPageSize,
      pageSizeOptions: [3, 5],
    },
    sorting: {
      sort: {
        field: 'lastName',
        direction: 'asc' as const,
      },
    },
    selection: {
      selectable: (user) => user.online,
      selectableMessage: (selectable) =>
        !selectable ? 'User is currently offline' : '',
      onSelectionChange: action('onSelectionChange'),
    },
    onChange: (criteria: CriteriaWithPagination<User>) =>
      action('onChange')(criteria),
  },
  render: (args: EuiBasicTableProps<User>) => <StatefulPlayground {...args} />,
};

export const MarkedRow: Story = {
  ...Playground,
  parameters: {
    codeSnippet: {
      snippet: `
      <EuiBasicTable rowProps={(user: User) => ({
        className: user.online ? 'euiTableRow--marked' : '',
      })}  />`,
    },
    controls: {
      include: [
        'rowProps',
        'columns',
        'items',
        'hasBackground',
        'scrollableInline',
      ],
    },
  },
  args: {
    ...Playground.args,
    rowProps: (user: User) => ({
      className: user.online ? 'euiTableRow--marked' : '',
      onClick: () => {},
    }),
  },
  render: (args: EuiBasicTableProps<User>) => <StatefulPlayground {...args} />,
};

export const ExpandedRow: Story = {
  parameters: {
    controls: {
      include: [
        'columns',
        'items',
        'itemIdToExpandedRowMap',
        'hasBackground',
        'scrollableInline',
      ],
    },
  },
  args: {
    tableCaption: 'EuiBasicTable playground',
    items: users,
    itemId: 'id',
    rowHeader: 'firstName',
    columns,
    itemIdToExpandedRowMap: {
      1: (
        <div>
          <strong>Expanded row 1</strong>
          <p>lorem ipsum dolor sit</p>
        </div>
      ),
    },
  },
};

type NestedTableProps = {
  hasLeadingIcon?: boolean;
  hasBackground?: boolean;
};

const NestedTable = ({
  hasLeadingIcon = false,
  hasBackground = true,
}: NestedTableProps) => {
  const { euiTheme } = useEuiTheme();

  const _items = users.slice(0, 3);
  const _columns = hasLeadingIcon
    ? [
        {
          name: '',
          render: () => <EuiIcon type="warning" aria-hidden={true} />,
          width: euiTheme.size.xl,
        },
        ...columns,
      ]
    : columns;

  return (
    <EuiBasicTable
      tableCaption="EuiBasicTable playground"
      items={_items}
      itemId="id"
      rowHeader="firstName"
      columns={_columns}
      hasBackground={hasBackground}
    />
  );
};

export const ExpandedNestedTable: Story = {
  parameters: {
    controls: {
      include: [
        'columns',
        'items',
        'itemIdToExpandedRowMap',
        'hasBackground',
        'scrollableInline',
      ],
    },
  },
  args: {
    tableCaption: 'EuiBasicTable playground',
    items: users,
    itemId: 'id',
    rowHeader: 'firstName',
    columns,
    itemIdToExpandedRowMap: {
      1: <NestedTable />,
      3: <NestedTable hasLeadingIcon />,
    },
    selection: {
      selectable: (user) => user.online,
      selectableMessage: (selectable) =>
        !selectable ? 'User is currently offline' : '',
      onSelectionChange: action('onSelectionChange'),
    },
  },
  render: function Render({
    itemIdToExpandedRowMap,
    hasBackground,
    ...rest
  }: EuiBasicTableProps<User>) {
    // story-only logic to inject hasBackground into nested tables
    // do not use in consumer code, set hasBackground directly on the nested table instead
    const _itemIdToExpandedRowMap = Object.fromEntries(
      Object.entries(itemIdToExpandedRowMap || {}).map(([key, value]) => [
        key,
        React.isValidElement(value)
          ? React.cloneElement(value, { hasBackground } as NestedTableProps)
          : value,
      ])
    );

    return (
      <StatefulPlayground
        // only passed to ensure same base size, casting to prevent showing the pagination controls
        pagination={{ pageSize: 5 } as Pagination}
        hasBackground={hasBackground}
        itemIdToExpandedRowMap={_itemIdToExpandedRowMap}
        {...rest}
      />
    );
  },
};

export const EmptyTable: Story = {
  args: {
    ...Playground.args,
    items: [],
    noItemsMessage: 'No users found',
  },
};

const columnsWithFooter: Array<EuiBasicTableColumn<User>> = [
  {
    ...columns[0],
    footer: ({ items }: { items: User[] }) => (
      <strong>{items.length} users</strong>
    ),
  },
  {
    ...columns[1],
    footer: 'Last names',
  },
  {
    ...columns[2],
    footer: <em>Multiple locations</em>,
  },
  {
    ...columns[3],
    footer: ({ items }: { items: User[] }) => {
      const onlineCount = items.filter((u) => u.online).length;
      return (
        <EuiHealth color={onlineCount > 0 ? 'success' : 'subdued'}>
          {onlineCount} / {items.length} online
        </EuiHealth>
      );
    },
  },
];

export const WithFooter: Story = {
  args: {
    tableCaption: 'EuiBasicTable with footer',
    items: users.slice(0, 5),
    itemId: 'id',
    rowHeader: 'firstName',
    columns: columnsWithFooter,
  },
};

export const DarkMode: Story = {
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
  args: {
    ...ExpandedRow.args,
    responsiveBreakpoint: true,
  },
};

export const HighContrastMobile: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    ...ExpandedRow.args,
    responsiveBreakpoint: true,
  },
};

export const LargeExpandedRow: Story = {
  tags: ['vrt-only'],
  args: {
    tableCaption: 'EuiBasicTable playground',
    items: users,
    itemId: 'id',
    rowHeader: 'firstName',
    columns,
    css: css`
      margin-block-start: -300px;
    `,
    itemIdToExpandedRowMap: {
      1: (
        <div
          css={css`
            block-size: 100vh;
          `}
        >
          <strong>Expanded row 1</strong>
          <p>lorem ipsum dolor sit</p>
        </div>
      ),
    },
  },
};

export const ExpandedNestedTableWithoutBackground: Story = {
  tags: ['vrt-only'],
  args: {
    ...ExpandedNestedTable.args,
    hasBackground: false,
    itemIdToExpandedRowMap: {
      1: <NestedTable hasBackground={false} />,
      3: <NestedTable hasBackground={false} hasLeadingIcon />,
    },
  },
};

const StatefulPlayground = ({
  items,
  pagination,
  sorting,
  tableCaption,
  ...rest
}: EuiBasicTableProps<User>) => {
  const [_items, setItems] = useState<User[]>([]);

  const updateItems = useCallback(() => {
    let sortedItems = [...items];

    if (sorting?.sort) {
      const { field, direction } = sorting?.sort;
      const directionIndex = direction === 'desc' ? -1 : 1;

      sortedItems = sortedItems.sort((a, b) =>
        a[field]! > b[field]! ? directionIndex : -directionIndex
      );
    }

    setItems(() => {
      return [...sortedItems].splice(
        0,
        pagination?.pageSize ?? initialPageSize
      );
    });
  }, [items, pagination, sorting]);

  useEffect(() => {
    updateItems();
  }, [items, pagination, sorting, updateItems]);

  return (
    <EuiBasicTable
      items={_items}
      pagination={pagination!}
      sorting={sorting}
      tableCaption={tableCaption}
      {...rest}
    />
  );
};

const scrollableColumns: Array<EuiBasicTableColumn<User>> = [
  {
    field: 'firstName',
    name: 'First Name',
    sortable: true,
    truncateText: true,
    mobileOptions: {
      render: (user: User) => (
        <span>
          {user.firstName} {user.lastName}
        </span>
      ),
      header: false,
      truncateText: false,
      enlarge: true,
      width: '100%',
    },
    width: '300px',
  },
  {
    field: 'lastName',
    name: 'Last Name',
    truncateText: true,
    sortable: true,
    mobileOptions: {
      show: false,
    },
    width: '300px',
  },
  {
    field: 'location',
    name: 'Location',
    nameTooltip: {
      content: 'The city and country in which this person resides',
    },
    truncateText: true,
    textOnly: true,
    render: (location: User['location']) => {
      return `${location.city}, ${location.country}`;
    },
    width: '400px',
  },
  {
    field: 'online',
    name: 'Online',
    dataType: 'boolean',
    nameTooltip: {
      content: 'Current online status',
    },
    render: (online: User['online']) => {
      const color = online ? 'success' : 'danger';
      const label = online ? 'Online' : 'Offline';
      return <EuiHealth color={color}>{label}</EuiHealth>;
    },
    sortable: true,
    mobileOptions: {
      show: false,
    },
  },
  {
    name: 'Actions',
    sticky: true,
    actions: [
      {
        name: 'User profile',
        description: ({ firstName, lastName }) =>
          `Visit ${firstName} ${lastName}'s profile`,
        icon: 'link',
        color: 'primary',
        type: 'icon',
        href: ({ id }) => `${window.location.href}?id=${id}`,
        target: '_self',
        'data-test-subj': 'action-outboundlink',
      },
      {
        name: (user: User) => (user.id ? 'Delete' : 'Remove'),
        description: ({ firstName, lastName }) =>
          `Delete ${firstName} ${lastName}`,
        icon: 'trash',
        color: 'danger',
        type: 'icon',
        onClick: () => {},
        'data-test-subj': ({ id }) => `action-delete-${id}`,
      },
      {
        name: 'Edit',
        description: 'Edit this user',
        icon: 'pencil',
        type: 'icon',
        onClick: () => {},
        'data-test-subj': 'action-edit',
      },
    ],
  },
];

export const Scrollable: Story = {
  args: {
    ...Playground.args,
    scrollableInline: true,
    stickyScrollbar: true,
    stickyHeader: true,
    responsiveBreakpoint: false,
    tableLayout: 'auto',
    columns: scrollableColumns,
  },
};

export const Panelled: Story = {
  args: {
    ...Playground.args,
    panelled: true,
  },
};

export const PanelledScrollableWithToolbar: Story = {
  tags: ['vrt-only'],
  args: {
    ...Scrollable.args,
    panelled: true,
  },
  render: function Render(args: EuiBasicTableProps<User>) {
    const panelProps = useEuiBasicTablePanelProps();
    return (
      <>
        <div {...panelProps} style={{ padding: '12px 8px' }}>
          Toolbar
        </div>
        <EuiBasicTable
          tableCaption="Panelled scrollable table"
          {...args}
          panelled
        />
      </>
    );
  },
};

export const Basic: Story = {
  render: (_args: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Users"
      rowHeader="firstName"
      items={[
        {
          id: 1,
          firstName: 'Ada',
          lastName: 'Lovelace',
          online: true,
          location: { city: 'London', country: 'UK' },
        },
        {
          id: 2,
          firstName: 'Grace',
          lastName: 'Hopper',
          online: false,
          location: { city: 'New York', country: 'USA' },
        },
        {
          id: 3,
          firstName: 'Alan',
          lastName: 'Turing',
          online: true,
          location: { city: 'Manchester', country: 'UK' },
        },
      ]}
      columns={[
        { field: 'firstName', name: 'First name' },
        { field: 'lastName', name: 'Last name' },
        {
          field: 'online',
          name: 'Online',
          render: (online: boolean) => (
            <EuiHealth color={online ? 'success' : 'danger'}>
              {online ? 'Online' : 'Offline'}
            </EuiHealth>
          ),
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const ToggleExpandedRows: Story = {
  render: function Render(_args: EuiBasicTableProps<User>) {
    const [expandedRows, setExpandedRows] = useState<
      Record<number, React.ReactNode>
    >({});

    const items: User[] = [
      {
        id: 1,
        firstName: 'Ada',
        lastName: 'Lovelace',
        online: true,
        location: { city: 'London', country: 'UK' },
      },
      {
        id: 2,
        firstName: 'Grace',
        lastName: 'Hopper',
        online: false,
        location: { city: 'New York', country: 'USA' },
      },
    ];

    const toggleRow = (user: User) => {
      setExpandedRows((previous) => {
        const next = { ...previous };
        if (next[user.id]) {
          delete next[user.id];
        } else {
          next[user.id] = (
            <EuiText size="s">
              {user.firstName} lives in {user.location.city}.
            </EuiText>
          );
        }
        return next;
      });
    };

    return (
      <EuiBasicTable
        tableCaption="Users"
        itemId="id"
        rowHeader="firstName"
        items={items}
        itemIdToExpandedRowMap={expandedRows}
        columns={[
          {
            isExpander: true,
            name: <span className="euiScreenReaderOnly">Expand</span>,
            render: (user: User) => (
              <EuiToolTip
                content={expandedRows[user.id] ? 'Collapse row' : 'Expand row'}
                disableScreenReaderOutput
              >
                <EuiButtonIcon
                  aria-label={
                    expandedRows[user.id] ? 'Collapse row' : 'Expand row'
                  }
                  iconType={
                    expandedRows[user.id]
                      ? 'chevronSingleDown'
                      : 'chevronSingleRight'
                  }
                  onClick={() => toggleRow(user)}
                />
              </EuiToolTip>
            ),
          },
          { field: 'firstName', name: 'First name' },
          { field: 'lastName', name: 'Last name' },
        ]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PaginationAndSorting: Story = {
  render: function Render(_args: EuiBasicTableProps<User>) {
    const [pageIndex, setPageIndex] = useState(0);
    const [pageSize, setPageSize] = useState(3);
    const [sortField, setSortField] = useState<keyof User>('firstName');
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

    const items: User[] = [
      {
        id: 1,
        firstName: 'Ada',
        lastName: 'Lovelace',
        online: true,
        location: { city: 'London', country: 'UK' },
      },
      {
        id: 2,
        firstName: 'Alan',
        lastName: 'Turing',
        online: true,
        location: { city: 'Manchester', country: 'UK' },
      },
      {
        id: 3,
        firstName: 'Grace',
        lastName: 'Hopper',
        online: false,
        location: { city: 'New York', country: 'USA' },
      },
      {
        id: 4,
        firstName: 'Katherine',
        lastName: 'Johnson',
        online: true,
        location: { city: 'Hampton', country: 'USA' },
      },
      {
        id: 5,
        firstName: 'Linus',
        lastName: 'Torvalds',
        online: false,
        location: { city: 'Portland', country: 'USA' },
      },
      {
        id: 6,
        firstName: 'Margaret',
        lastName: 'Hamilton',
        online: true,
        location: { city: 'Cambridge', country: 'USA' },
      },
    ];

    const sortedItems = [...items].sort((a, b) => {
      const result = String(a[sortField]).localeCompare(String(b[sortField]));
      return sortDirection === 'asc' ? result : -result;
    });
    const pageItems = sortedItems.slice(
      pageIndex * pageSize,
      (pageIndex + 1) * pageSize
    );

    return (
      <EuiBasicTable
        tableCaption="Users"
        itemId="id"
        rowHeader="firstName"
        items={pageItems}
        columns={[
          { field: 'firstName', name: 'First name', sortable: true },
          { field: 'lastName', name: 'Last name', sortable: true },
        ]}
        pagination={{
          pageIndex,
          pageSize,
          totalItemCount: items.length,
          pageSizeOptions: [3, 6],
        }}
        sorting={{ sort: { field: sortField, direction: sortDirection } }}
        onChange={({ page, sort }: CriteriaWithPagination<User>) => {
          if (page) {
            setPageIndex(page.index);
            setPageSize(page.size);
          }
          if (sort) {
            setSortField(sort.field);
            setSortDirection(sort.direction);
          }
        }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RowActions: Story = {
  render: (_args: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Users with row actions"
      itemId="id"
      rowHeader="firstName"
      items={users.slice(0, 3)}
      selection={{ onSelectionChange: () => {} }}
      columns={[
        { field: 'firstName', name: 'First name' },
        { field: 'lastName', name: 'Last name' },
        {
          name: 'Actions',
          actions: [
            {
              name: 'Edit',
              description: 'Edit this user',
              icon: 'pencil',
              type: 'icon',
              isPrimary: true,
              onClick: () => {},
            },
            {
              name: 'Delete',
              description: 'Delete this user',
              icon: 'trash',
              type: 'icon',
              color: 'danger',
              isPrimary: true,
              onClick: () => {},
            },
            {
              name: 'Clone',
              description: 'Clone this user',
              icon: 'copy',
              type: 'icon',
              onClick: () => {},
            },
          ],
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const ColumnDisplay: Story = {
  render: (_args: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Servers"
      rowHeader="name"
      items={[
        {
          id: 1,
          name: 'api-01',
          requests: 12840,
          updated: '2026-03-14T09:30:00Z',
          healthy: true,
        },
        {
          id: 2,
          name: 'api-02',
          requests: 9215,
          updated: '2026-03-15T14:05:00Z',
          healthy: false,
        },
        {
          id: 3,
          name: 'worker-01',
          requests: 410,
          updated: '2026-03-16T08:45:00Z',
          healthy: true,
        },
      ]}
      columns={[
        { field: 'name', name: 'Name' },
        {
          field: 'requests',
          name: 'Requests',
          dataType: 'number',
          nameTooltip: { content: 'Requests in the last 24 hours' },
        },
        { field: 'updated', name: 'Updated', dataType: 'date' },
        {
          field: 'healthy',
          name: 'Status',
          render: (healthy: boolean) => (
            <EuiHealth color={healthy ? 'success' : 'danger'}>
              {healthy ? 'Healthy' : 'Unhealthy'}
            </EuiHealth>
          ),
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const RowSelection: Story = {
  render: (_args: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Servers with row selection"
      itemId="id"
      rowHeader="name"
      items={[
        { id: 1, name: 'api-01', locked: false },
        { id: 2, name: 'api-02', locked: true },
        { id: 3, name: 'worker-01', locked: false },
      ]}
      columns={[{ field: 'name', name: 'Name' }]}
      selection={{
        initialSelected: [{ id: 1, name: 'api-01', locked: false }],
        onSelectionChange: () => {},
        selectable: (server: { locked: boolean }) => !server.locked,
        selectableMessage: (selectable: boolean) =>
          selectable ? '' : 'This server is locked',
      }}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const MarkedRows: Story = {
  render: (_args: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Users with marked rows"
      rowHeader="firstName"
      items={[
        { id: 1, firstName: 'Ada', lastName: 'Lovelace', online: true },
        { id: 2, firstName: 'Grace', lastName: 'Hopper', online: false },
        { id: 3, firstName: 'Alan', lastName: 'Turing', online: true },
      ]}
      columns={[
        { field: 'firstName', name: 'First name' },
        { field: 'lastName', name: 'Last name' },
      ]}
      rowProps={(user: { online: boolean }) => ({
        className: user.online ? 'euiTableRow--marked' : '',
      })}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const TableLayout: Story = {
  args: { tableLayout: 'auto' },
  argTypes: { tableLayout: { control: 'select', options: ['fixed', 'auto'] } },
  render: ({ tableLayout }: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Servers with different alignment"
      rowHeader="name"
      tableLayout={tableLayout}
      items={[
        {
          id: 1,
          name: 'api-01',
          description:
            'Handles all public API traffic for the production environment.',
        },
        { id: 2, name: 'worker-01', description: 'Runs background jobs.' },
      ]}
      columns={[
        { field: 'name', name: 'Name', valign: 'middle', width: '120px' },
        {
          field: 'description',
          name: 'Description',
          truncateText: true,
          align: 'right',
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const AlwaysResponsive: Story = {
  render: (_args: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Users in the mobile layout"
      responsiveBreakpoint
      rowHeader="firstName"
      items={[
        { id: 1, firstName: 'Ada', lastName: 'Lovelace' },
        { id: 2, firstName: 'Grace', lastName: 'Hopper' },
      ]}
      columns={[
        { field: 'firstName', name: 'First name' },
        {
          field: 'lastName',
          name: 'Last name',
          mobileOptions: { header: false },
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const InlineScrolling: Story = {
  render: (_args: EuiBasicTableProps<User>) => (
    <EuiBasicTable
      tableCaption="Servers with inline scrolling"
      rowHeader="name"
      scrollableInline
      stickyScrollbar
      items={[
        {
          id: 1,
          name: 'api-01',
          region: 'eu-west-1',
          owner: 'Platform team',
          description:
            'Handles all public API traffic for the production environment.',
        },
        {
          id: 2,
          name: 'worker-01',
          region: 'us-east-1',
          owner: 'Data team',
          description: 'Runs background jobs and scheduled exports.',
        },
      ]}
      columns={[
        { field: 'name', name: 'Name', width: '120px' },
        { field: 'region', name: 'Region', width: '120px' },
        { field: 'owner', name: 'Owner', width: '160px' },
        { field: 'description', name: 'Description', minWidth: '420px' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};
