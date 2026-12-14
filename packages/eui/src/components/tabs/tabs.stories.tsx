/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { EuiIcon } from '../icon';
import { EuiNotificationBadge } from '../badge';
import { EuiTab } from './tab';
import { EuiTabs, EuiTabsProps } from './tabs';

const tabs = [
  {
    id: 'tab--1',
    name: 'Tab 1',
  },
  {
    id: 'tab--2',
    name: 'Tab 2',
  },
  {
    id: 'tab--3',
    name: 'Tab 3',
  },
];

const onTabClick = (id: string) => action('onClick')({ id });

const meta: Meta<EuiTabsProps> = {
  title: 'Navigation/EuiTabs/EuiTabs',
  component: EuiTabs,
  argTypes: {
    children: {
      // @ts-ignore - overwriting to ensure correct expected type
      type: 'ReactNode',
    },
  },
  args: {
    bottomBorder: true,
    expand: false,
    size: 'm',
  },
};

export default meta;
type Story = StoryObj<EuiTabsProps>;

export const Playground: Story = {
  render: (args) => <StatefulTabs {...args} />,
};

const StatefulTabs: FunctionComponent<EuiTabsProps> = (args) => {
  const [selectedId, setSelectedId] = useState(tabs[0].id);

  return (
    <EuiTabs {...args}>
      {tabs.map((tab) => (
        <EuiTab
          key={tab.id}
          onClick={() => {
            setSelectedId(tab.id);
            onTabClick(tab.id);
          }}
          isSelected={tab.id === selectedId}
        >
          {tab.name}
        </EuiTab>
      ))}
    </EuiTabs>
  );
};

export const Documentation: Story = {
  args: { bottomBorder: true, expand: false, size: 'm' },
  argTypes: {
    bottomBorder: { control: 'boolean' },
    expand: { control: 'boolean' },
    size: { control: 'select', options: ['s', 'm', 'l'] },
  },
  render: function Render({ bottomBorder, expand, size }: EuiTabsProps) {
    const [selectedId, setSelectedId] = useState('cobalt');

    return (
      <EuiTabs bottomBorder={bottomBorder} expand={expand} size={size}>
        <EuiTab
          isSelected={selectedId === 'cobalt'}
          onClick={() => setSelectedId('cobalt')}
        >
          Cobalt
        </EuiTab>
        <EuiTab
          isSelected={selectedId === 'dextrose'}
          onClick={() => setSelectedId('dextrose')}
        >
          Dextrose
        </EuiTab>
      </EuiTabs>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const TabsWithIconAndBadge: Story = {
  render: function Render() {
    const [selectedId, setSelectedId] = useState('cobalt');

    return (
      <EuiTabs>
        <EuiTab
          isSelected={selectedId === 'cobalt'}
          onClick={() => setSelectedId('cobalt')}
        >
          Cobalt
        </EuiTab>
        <EuiTab
          isSelected={selectedId === 'hydrogen'}
          onClick={() => setSelectedId('hydrogen')}
          prepend={<EuiIcon type="chartHeatmap" aria-hidden={true} />}
          disabled
        >
          Hydrogen
        </EuiTab>
        <EuiTab
          isSelected={selectedId === 'glutamate'}
          onClick={() => setSelectedId('glutamate')}
          append={<EuiNotificationBadge size="m">10</EuiNotificationBadge>}
        >
          Monosodium Glutamate
        </EuiTab>
      </EuiTabs>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const LongTabContent: Story = {
  tags: ['vrt-only'],
  args: {
    children: (
      <>
        <EuiTab>Very long tab content that should not wrap</EuiTab>
        <EuiTab href="#" css={{ maxWidth: 200 }}>
          Very very long tab content that should have ellipses
        </EuiTab>
      </>
    ),
  },
};
