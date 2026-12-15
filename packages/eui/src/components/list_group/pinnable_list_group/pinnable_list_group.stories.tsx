/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { moveStorybookControlsToCategory } from '../../../../.storybook/utils';
import {
  EuiPinnableListGroup,
  EuiPinnableListGroupProps,
  EuiPinnableListGroupItemProps,
} from './pinnable_list_group';
import React, { useState } from 'react';

const meta: Meta<EuiPinnableListGroupProps> = {
  title: 'Display/EuiPinnableListGroup',
  component: EuiPinnableListGroup,
};
moveStorybookControlsToCategory(
  meta,
  ['bordered', 'color', 'maxWidth', 'showToolTips', 'wrapText'],
  'EuiListGroup props'
);

export default meta;
type Story = StoryObj<EuiPinnableListGroupProps>;

export const Playground: Story = {
  args: {
    listItems: [
      {
        label: 'First item with pinned: true',

        pinned: true,
      },
      { label: 'Second item with iconType', iconType: 'home' },
      { label: 'Third item with isActive: true', isActive: true },
      {
        label: 'Fourth item with extraAction',
        extraAction: { iconType: 'bell', alwaysShow: true },
      },
    ],
    onPinClick: () => {},
  },
};

export const Basic: Story = {
  render: (_args: EuiPinnableListGroupProps) => (
    <EuiPinnableListGroup
      listItems={[
        { id: '1', label: 'Pinned item', pinned: true },
        { id: '2', label: 'Unpinned item', pinned: false },
      ]}
      onPinClick={() => {}}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Pinning: Story = {
  render: function Render() {
    const [listItems, setListItems] = useState([
      { id: '1', label: 'Dashboard', pinned: true },
      { id: '2', label: 'Discover', pinned: false },
      { id: '3', label: 'Maps', pinned: false },
    ]);

    const onPinClick = (item: EuiPinnableListGroupItemProps) => {
      setListItems((items) =>
        items.map((listItem) =>
          listItem.id === item.id
            ? { ...listItem, pinned: !listItem.pinned }
            : listItem
        )
      );
    };

    return (
      <EuiPinnableListGroup listItems={listItems} onPinClick={onPinClick} />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PinningOff: Story = {
  render: (_args: EuiPinnableListGroupProps) => (
    <EuiPinnableListGroup
      listItems={[
        { id: '1', label: 'Dashboard', pinned: true },
        { id: '2', label: 'Discover', pinned: false },
        { id: '3', label: 'Settings', pinnable: false },
      ]}
      onPinClick={() => {}}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const PinTitles: Story = {
  render: (_args: EuiPinnableListGroupProps) => (
    <EuiPinnableListGroup
      listItems={[
        { id: '1', label: 'Dashboard', pinned: true },
        { id: '2', label: 'Discover', pinned: false },
      ]}
      onPinClick={() => {}}
      pinTitle={(item) => `Pin ${item.label} to the top`}
      unpinTitle={(item) => `Unpin ${item.label}`}
    />
  ),
  parameters: { vrt: { skip: true } },
};
