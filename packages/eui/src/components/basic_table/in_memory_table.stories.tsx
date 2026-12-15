/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { faker } from '@faker-js/faker';
import { moveStorybookControlsToCategory } from '../../../.storybook/utils';

import { EuiLink } from '../link';
import { EuiHealth } from '../health';
import type { EuiBasicTableColumn } from './basic_table';

import { EuiInMemoryTable, EuiInMemoryTableProps } from './in_memory_table';
import { useEuiBasicTablePanelProps } from './use_panel_props';
import { EuiSwitch } from '../form';
import { EuiFlexGroup } from '../flex';
import { EuiSpacer } from '../spacer';
import { EuiButton } from '../button';
import { EuiSearchBarProps } from '../search_bar';

// Set static seed so that the generated faker data is consistent between page loads
faker.seed(8_02_2010);

const meta: Meta<EuiInMemoryTableProps> = {
  title: 'Tabular Content/EuiInMemoryTable',
  // @ts-ignore complex
  component: EuiInMemoryTable,
  args: {
    allowNeutralSort: true,
    searchFormat: 'eql',
    error: '',
    loading: false,
    // Set to strings for easier testing
    noItemsMessage: '',
    childrenBetween: '',
    // Inherited from EuiTable
    responsiveBreakpoint: 'm',
    tableLayout: 'fixed',
    hasBackground: true,
    scrollableInline: false,
    panelled: false,
  },
};
moveStorybookControlsToCategory(
  meta,
  ['responsiveBreakpoint', 'tableLayout', 'hasBackground', 'scrollableInline'],
  'EuiTable props'
);

moveStorybookControlsToCategory(meta, ['panelled'], 'EuiBasicTable props');

export default meta;
type Story = StoryObj<EuiInMemoryTableProps<User>>;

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

for (let i = 0; i < 20; i++) {
  users.push({
    id: i + 1,
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    online: faker.datatype.boolean(),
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
        name: <>Clone</>,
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

export const KitchenSink: Story = {
  args: {
    tableCaption: 'Kitchen sink story',
    items: users,
    itemId: 'id',
    rowHeader: 'firstName',
    columns,
    pagination: {
      initialPageSize: 5,
      pageSizeOptions: [3, 5, 8],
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
    },
    search: {
      box: {
        incremental: true,
      },
      filters: [
        {
          type: 'is',
          field: 'online',
          name: 'Online',
          negatedName: 'Offline',
        },
        {
          type: 'field_value_selection',
          field: 'location.country',
          name: 'Country',
          multiSelect: false,
          options: users.map(({ location: { country } }) => ({
            value: country,
          })),
        },
      ],
    },
  },
  // Don't pass the default Storybook action listener for `onChange`,
  // or the automatic uncontrolled pagination & sorting won't work
  render: ({
    onChange,
    tableCaption,
    ...args
  }: EuiInMemoryTableProps<User>) => (
    <EuiInMemoryTable tableCaption={tableCaption} {...args} />
  ),
};

const Toolbar = () => {
  const [showTwo, setShowTwo] = useState(false);
  const panelProps = useEuiBasicTablePanelProps();

  return (
    <>
      <div {...panelProps} style={{ padding: '12px 8px' }}>
        Hello, World! This is supposed to resemble a custom table toolbar.{' '}
        <EuiButton
          color="text"
          size="s"
          onClick={() => setShowTwo((value) => !value)}
        >
          {showTwo ? 'Show one' : 'Show two'}
        </EuiButton>
      </div>
      {showTwo && (
        <div {...panelProps} style={{ padding: '12px 8px' }}>
          <span role="img" aria-label="Waving hand">
            👋
          </span>{' '}
          Second panel
        </div>
      )}
    </>
  );
};

const PanelledDemo = ({
  panelled: panelledProp,
  tableCaption,
  ...rest
}: EuiInMemoryTableProps<User>) => {
  const [panelled, setPanelled] = useState<boolean>(panelledProp ?? false);
  const [toolbarPanelVisible, setToolbarPanelVisible] = useState(false);
  const [paginationEnabled, setPaginationEnabled] = useState(true);

  useEffect(() => {
    setPanelled(panelledProp ?? false);
  }, [panelledProp]);

  return (
    <>
      <EuiFlexGroup gutterSize="m">
        <EuiSwitch
          label="Panelled"
          checked={panelled}
          onChange={() => setPanelled((value) => !value)}
        />
        <EuiSwitch
          label="Toolbar panel"
          disabled={!panelled}
          checked={toolbarPanelVisible}
          onChange={() => setToolbarPanelVisible((value) => !value)}
        />
        <EuiSwitch
          label="Pagination enabled"
          disabled={!panelled}
          checked={paginationEnabled}
          onChange={() => setPaginationEnabled((value) => !value)}
        />
      </EuiFlexGroup>
      <EuiSpacer />
      <EuiInMemoryTable
        tableCaption={tableCaption}
        {...rest}
        panelled={panelled}
        childrenBetween={toolbarPanelVisible && <Toolbar />}
        pagination={paginationEnabled ? rest.pagination! : false}
      />
    </>
  );
};

export const Panelled: Story = {
  ...KitchenSink,
  args: {
    ...KitchenSink.args,
    panelled: true,
  },
  // Don't pass the default Storybook action listener for `onChange`,
  // or the automatic uncontrolled pagination & sorting won't work
  render: ({ onChange, ...props }: EuiInMemoryTableProps<User>) => (
    <PanelledDemo {...props} />
  ),
};

type DocumentationUser = {
  id: number;
  firstName: string;
  lastName: string;
  online: boolean;
};

const documentationUsers: DocumentationUser[] = [
  { id: 1, firstName: 'Ada', lastName: 'Lovelace', online: true },
  { id: 2, firstName: 'Grace', lastName: 'Hopper', online: false },
  { id: 3, firstName: 'Alan', lastName: 'Turing', online: true },
];

const documentationColumns: Array<EuiBasicTableColumn<DocumentationUser>> = [
  {
    field: 'firstName',
    name: 'First name',
    sortable: true,
    truncateText: true,
  },
  {
    field: 'lastName',
    name: 'Last name',
    sortable: true,
    truncateText: true,
  },
  {
    field: 'online',
    name: 'Online',
    dataType: 'boolean',
    sortable: true,
    render: (online: boolean) => (
      <EuiHealth color={online ? 'success' : 'danger'}>
        {online ? 'Online' : 'Offline'}
      </EuiHealth>
    ),
  },
];

export const Basic: StoryObj<EuiInMemoryTableProps<DocumentationUser>> = {
  render: (_args: EuiInMemoryTableProps<DocumentationUser>) => (
    <EuiInMemoryTable
      tableCaption="Users"
      items={documentationUsers}
      columns={documentationColumns}
      search={true}
      sorting={true}
      pagination={true}
    />
  ),
  parameters: {
    codeSnippet: {
      snippet: `type User = {
  id: number;
  firstName: string;
  lastName: string;
  online: boolean;
};

const users: User[] = [
  { id: 1, firstName: 'Ada', lastName: 'Lovelace', online: true },
  { id: 2, firstName: 'Grace', lastName: 'Hopper', online: false },
  { id: 3, firstName: 'Alan', lastName: 'Turing', online: true },
];

const columns: Array<EuiBasicTableColumn<User>> = [
  { field: 'firstName', name: 'First name', sortable: true, truncateText: true },
  { field: 'lastName', name: 'Last name', sortable: true, truncateText: true },
  {
    field: 'online',
    name: 'Online',
    dataType: 'boolean',
    sortable: true,
    render: (online: boolean) => (
      <EuiHealth color={online ? 'success' : 'danger'}>
        {online ? 'Online' : 'Offline'}
      </EuiHealth>
    ),
  },
];

<EuiInMemoryTable
  tableCaption="Users"
  items={users}
  columns={columns}
  search={true}
  sorting={true}
  pagination={true}
/>`,
    },
    vrt: { skip: true },
  },
};

export const Selection: StoryObj<EuiInMemoryTableProps<DocumentationUser>> = {
  render: function Render(_args: EuiInMemoryTableProps<DocumentationUser>) {
    type User = {
      id: number;
      firstName: string;
      lastName: string;
      online: boolean;
    };

    const users: User[] = [
      { id: 1, firstName: 'Ada', lastName: 'Lovelace', online: true },
      { id: 2, firstName: 'Grace', lastName: 'Hopper', online: false },
      { id: 3, firstName: 'Alan', lastName: 'Turing', online: true },
    ];

    const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

    const columns: Array<EuiBasicTableColumn<User>> = [
      { field: 'firstName', name: 'First name' },
      { field: 'lastName', name: 'Last name' },
    ];

    return (
      <EuiInMemoryTable
        tableCaption="Users"
        items={users}
        columns={columns}
        itemId="id"
        selection={{
          selected: selectedUsers,
          onSelectionChange: setSelectedUsers,
        }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Search: StoryObj<EuiInMemoryTableProps<DocumentationUser>> = {
  render: function Render(_args: EuiInMemoryTableProps<DocumentationUser>) {
    type User = {
      id: number;
      firstName: string;
      lastName: string;
      location: string;
      online: boolean;
    };

    const users: User[] = [
      {
        id: 1,
        firstName: 'Ada',
        lastName: 'Lovelace',
        location: 'United Kingdom',
        online: true,
      },
      {
        id: 2,
        firstName: 'Grace',
        lastName: 'Hopper',
        location: 'United States',
        online: false,
      },
      {
        id: 3,
        firstName: 'Alan',
        lastName: 'Turing',
        location: 'United Kingdom',
        online: true,
      },
      {
        id: 4,
        firstName: 'Katherine',
        lastName: 'Johnson',
        location: 'United States',
        online: true,
      },
    ];

    const columns: Array<EuiBasicTableColumn<User>> = [
      { field: 'firstName', name: 'First name', sortable: true },
      { field: 'lastName', name: 'Last name', sortable: true },
      { field: 'location', name: 'Location' },
      {
        field: 'online',
        name: 'Online',
        dataType: 'boolean',
        sortable: true,
        render: (online: boolean) => (
          <EuiHealth color={online ? 'success' : 'danger'}>
            {online ? 'Online' : 'Offline'}
          </EuiHealth>
        ),
      },
    ];

    const search: EuiSearchBarProps = {
      box: { incremental: true, schema: true },
      filters: [
        {
          type: 'is',
          field: 'online',
          name: 'Online',
          negatedName: 'Offline',
        },
        {
          type: 'field_value_selection',
          field: 'location',
          name: 'Location',
          multiSelect: false,
          options: [{ value: 'United Kingdom' }, { value: 'United States' }],
        },
      ],
    };

    return (
      <EuiInMemoryTable
        tableCaption="Users"
        items={users}
        columns={columns}
        search={search}
        sorting={true}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithCustomPanel: StoryObj<
  EuiInMemoryTableProps<DocumentationUser>
> = {
  render: function Render(_args: EuiInMemoryTableProps<DocumentationUser>) {
    type User = {
      id: number;
      firstName: string;
      lastName: string;
    };

    const users: User[] = [
      { id: 1, firstName: 'Ada', lastName: 'Lovelace' },
      { id: 2, firstName: 'Grace', lastName: 'Hopper' },
      { id: 3, firstName: 'Alan', lastName: 'Turing' },
    ];

    const columns: Array<EuiBasicTableColumn<User>> = [
      { field: 'firstName', name: 'First name', sortable: true },
      { field: 'lastName', name: 'Last name', sortable: true },
    ];

    const panelProps = useEuiBasicTablePanelProps();

    return (
      <EuiInMemoryTable
        tableCaption="Users"
        items={users}
        columns={columns}
        childrenBetween={
          <div {...panelProps} style={{ padding: 12 }}>
            A custom panel styled with useEuiBasicTablePanelProps
          </div>
        }
        panelled
        sorting={true}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Sorting: StoryObj<EuiInMemoryTableProps<DocumentationUser>> = {
  render: function Render(_args: EuiInMemoryTableProps<DocumentationUser>) {
    type User = {
      id: number;
      firstName: string;
      lastName: string;
    };

    const users: User[] = [
      { id: 1, firstName: 'Ada', lastName: 'Lovelace' },
      { id: 2, firstName: 'Grace', lastName: 'Hopper' },
      { id: 3, firstName: 'Alan', lastName: 'Turing' },
    ];

    const columns: Array<EuiBasicTableColumn<User>> = [
      { field: 'firstName', name: 'First name', sortable: true },
      { field: 'lastName', name: 'Last name', sortable: true },
    ];

    return (
      <EuiInMemoryTable
        tableCaption="Users"
        items={users}
        columns={columns}
        sorting={{ sort: { field: 'lastName', direction: 'asc' } }}
        allowNeutralSort={false}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomSortValues: StoryObj<
  EuiInMemoryTableProps<DocumentationUser>
> = {
  render: function Render(_args: EuiInMemoryTableProps<DocumentationUser>) {
    type Animal = {
      id: number;
      animal: string;
      weight: number;
    };

    const animals: Animal[] = [
      { id: 1, animal: 'Cat', weight: 4500 },
      { id: 2, animal: 'Elephant', weight: 5400000 },
      { id: 3, animal: 'Rabbit', weight: 2000 },
    ];

    const columns: Array<EuiBasicTableColumn<Animal>> = [
      { field: 'animal', name: 'Animal', sortable: true },
      {
        name: 'Weight',
        render: ({ weight }: Animal) => `${weight / 1000}kg`,
        sortable: ({ weight }: Animal) => weight,
      },
    ];

    return (
      <EuiInMemoryTable
        tableCaption="Animals"
        items={animals}
        columns={columns}
        sorting={true}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Pagination: StoryObj<EuiInMemoryTableProps<DocumentationUser>> = {
  render: function Render(_args: EuiInMemoryTableProps<DocumentationUser>) {
    type User = {
      id: number;
      firstName: string;
      lastName: string;
    };

    const users: User[] = [
      { id: 1, firstName: 'Ada', lastName: 'Lovelace' },
      { id: 2, firstName: 'Grace', lastName: 'Hopper' },
      { id: 3, firstName: 'Alan', lastName: 'Turing' },
      { id: 4, firstName: 'Katherine', lastName: 'Johnson' },
      { id: 5, firstName: 'Margaret', lastName: 'Hamilton' },
      { id: 6, firstName: 'Edsger', lastName: 'Dijkstra' },
    ];

    const columns: Array<EuiBasicTableColumn<User>> = [
      { field: 'firstName', name: 'First name' },
      { field: 'lastName', name: 'Last name' },
    ];

    return (
      <EuiInMemoryTable
        tableCaption="Users"
        items={users}
        columns={columns}
        pagination={{ initialPageSize: 3, pageSizeOptions: [3, 6] }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const EmptyState: StoryObj<EuiInMemoryTableProps<DocumentationUser>> = {
  render: function Render(_args: EuiInMemoryTableProps<DocumentationUser>) {
    type User = {
      id: number;
      firstName: string;
      lastName: string;
    };

    const users: User[] = [];

    const columns: Array<EuiBasicTableColumn<User>> = [
      { field: 'firstName', name: 'First name' },
      { field: 'lastName', name: 'Last name' },
    ];

    return (
      <EuiInMemoryTable
        tableCaption="Users"
        items={users}
        columns={columns}
        noItemsMessage="No users yet"
        childrenBetween="Invite people to see them here."
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
