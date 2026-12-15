/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiIcon } from '../icon';
import { EuiToken } from '../token';

import { EuiTreeView, EuiTreeViewProps } from './tree_view';

const meta: Meta<EuiTreeViewProps> = {
  title: 'Navigation/EuiTreeView/EuiTreeView',
  component: EuiTreeView,
  decorators: [
    (Story) => (
      // Wrap in a fixed-width container to ensure a clear VRT snapshot
      <div style={{ minWidth: 320 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    'aria-label': {
      type: {
        name: 'string',
        required: true,
      },
      description:
        'Passing either an `aria-label` or an `aria-labelledby` is required for accessibility.',
    },
    'aria-labelledby': {
      type: { name: 'string', required: true },
      description:
        'Passing either an `aria-label` or an `aria-labelledby` is required for accessibility.',
    },
  },
  args: {
    // Component defaults
    display: 'default',
    expandByDefault: false,
    showExpansionArrows: false,
  },
};

export default meta;
type Story = StoryObj<EuiTreeViewProps>;

export const Playground: Story = {
  args: {
    'aria-label': 'Directory of items',
    items: [
      {
        label: 'Item One',
        id: 'item_one',
        icon: <EuiIcon type="folder" aria-hidden={true} />,
        iconWhenExpanded: <EuiIcon type="folderOpen" aria-hidden={true} />,
        isExpanded: true,
        children: [
          {
            label: 'Item A',
            id: 'item_a',
            icon: <EuiIcon type="document" aria-hidden={true} />,
          },
          {
            label: 'Item B',
            id: 'item_b',
            useEmptyIcon: true,
            children: [
              {
                label: 'A Cloud',
                id: 'item_cloud',
                icon: <EuiToken iconType="tokenConstant" />,
              },
              {
                label: "I'm a Bug",
                id: 'item_bug',
                icon: <EuiToken iconType="tokenEnum" />,
                css: ({ euiTheme }) => `color: ${euiTheme.colors.textDanger}`,
              },
            ],
          },
          {
            label: 'Item C',
            id: 'item_c',
            children: [
              {
                label: 'Another Cloud',
                id: 'item_cloud2',
                icon: <EuiToken iconType="tokenConstant" />,
              },
              {
                label:
                  'This one is a really long string that we will check truncates correctly',
                id: 'item_bug2',
                useEmptyIcon: true,
                callback: () => '',
              },
            ],
          },
        ],
      },
      {
        label: 'Item Two',
        id: 'item_two',
      },
    ],
  },
};

const items = [
  {
    label: 'Item One',
    id: 'item_one',
    icon: <EuiIcon type="folder" aria-hidden={true} />,
    iconWhenExpanded: <EuiIcon type="folderOpen" aria-hidden={true} />,
    isExpanded: true,
    children: [
      {
        label: 'Item A',
        id: 'item_a',
        icon: <EuiIcon type="document" aria-hidden={true} />,
      },
      {
        label: 'Item B',
        id: 'item_b',
        icon: <EuiIcon type="chevronSingleRight" aria-hidden={true} />,
        iconWhenExpanded: (
          <EuiIcon type="chevronSingleDown" aria-hidden={true} />
        ),
        children: [
          {
            label: 'A Cloud',
            id: 'item_cloud',
            icon: <EuiToken iconType="tokenConstant" />,
          },
        ],
      },
    ],
  },
  {
    label: 'Item Two',
    id: 'item_two',
  },
];

export const Basic: Story = {
  args: {
    display: 'default',
    expandByDefault: false,
    showExpansionArrows: false,
  },
  argTypes: {
    display: { control: 'select', options: ['default', 'compressed'] },
    expandByDefault: { control: 'boolean' },
    showExpansionArrows: { control: 'boolean' },
  },
  render: ({
    display,
    expandByDefault,
    showExpansionArrows,
  }: EuiTreeViewProps) => (
    <EuiTreeView
      aria-label="Sample folder tree"
      display={display}
      expandByDefault={expandByDefault}
      items={items}
      showExpansionArrows={showExpansionArrows}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithIcons: Story = {
  render: () => (
    <EuiTreeView
      aria-label="Folder tree with icons"
      items={[
        {
          label: 'src',
          id: 'src',
          icon: <EuiIcon type="folder" aria-hidden={true} />,
          iconWhenExpanded: <EuiIcon type="folderOpen" aria-hidden={true} />,
          children: [
            {
              label: 'index.ts',
              id: 'index',
              icon: <EuiIcon type="document" aria-hidden={true} />,
            },
            {
              label: 'MAX_RETRIES',
              id: 'max_retries',
              icon: <EuiToken iconType="tokenConstant" />,
            },
          ],
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Expansion: Story = {
  args: { showExpansionArrows: true },
  argTypes: { showExpansionArrows: { control: 'boolean' } },
  render: ({ showExpansionArrows }: EuiTreeViewProps) => (
    <EuiTreeView
      aria-label="Folder tree with an expanded node"
      items={[
        {
          label: 'src',
          id: 'src',
          isExpanded: true,
          children: [
            { label: 'index.ts', id: 'index' },
            {
              label: 'components',
              id: 'components',
              children: [{ label: 'button.tsx', id: 'button' }],
            },
          ],
        },
        { label: 'README.md', id: 'readme' },
      ]}
      showExpansionArrows={showExpansionArrows}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Compressed: Story = {
  args: { display: 'compressed' },
  argTypes: {
    display: { control: 'select', options: ['default', 'compressed'] },
  },
  render: ({ display }: EuiTreeViewProps) => (
    <EuiTreeView
      aria-label="Compressed folder tree"
      display={display}
      items={[
        {
          label: 'src',
          id: 'src',
          icon: <EuiIcon type="folder" size="s" aria-hidden={true} />,
          iconWhenExpanded: (
            <EuiIcon type="folderOpen" size="s" aria-hidden={true} />
          ),
          isExpanded: true,
          children: [
            {
              label: 'MAX_RETRIES',
              id: 'max_retries',
              icon: <EuiToken iconType="tokenConstant" size="xs" />,
            },
            {
              label: 'index.ts',
              id: 'index',
              icon: <EuiIcon type="document" size="s" aria-hidden={true} />,
            },
          ],
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithCallback: Story = {
  render: function Render(_args: EuiTreeViewProps) {
    const [clicks, setClicks] = useState(0);

    return (
      <EuiTreeView
        aria-label="Folder tree with a click callback"
        items={[
          {
            label: 'src',
            id: 'src',
            isExpanded: true,
            children: [
              {
                label: `Clicked ${clicks} times`,
                id: 'index',
                callback: () => {
                  setClicks(clicks + 1);
                  return '';
                },
              },
            ],
          },
        ]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
