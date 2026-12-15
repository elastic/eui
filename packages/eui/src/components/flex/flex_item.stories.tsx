/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFlexGroup } from './flex_group';
import { EuiFlexItem, EuiFlexItemProps } from './flex_item';
import { EuiButton } from '../button';
import { EuiPanel } from '../panel';

const meta: Meta<EuiFlexItemProps> = {
  title: 'Layout/EuiFlexItem',
  component: EuiFlexItem,
  argTypes: {
    grow: {
      options: [false, true, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, null],
      control: 'select',
    },
    component: { control: 'text' },
  },
  args: {
    // Component defaults
    grow: true,
    component: 'div',
  },
};

export default meta;
type Story = StoryObj<EuiFlexItemProps>;

export const Playground: Story = {
  args: {
    children: 'Flex item',
  },
  render: ({ ...args }) => (
    <EuiFlexGroup responsive={false}>
      <EuiFlexItem
        css={{ backgroundColor: 'rgba(0, 119, 204, 0.1)' }}
        {...args}
      />
    </EuiFlexGroup>
  ),
};

export const Basic: Story = {
  args: { grow: 2 },
  argTypes: {
    grow: { control: 'select', options: [false, true, 0, 1, 2, 3] },
  },
  render: ({ grow }: EuiFlexItemProps) => (
    <EuiFlexGroup>
      <EuiFlexItem grow={false}>Does not grow</EuiFlexItem>
      <EuiFlexItem grow={grow}>Controlled item</EuiFlexItem>
      <EuiFlexItem>Grows</EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const WrappedContent: Story = {
  render: function Render(_args: EuiFlexItemProps) {
    return (
      <EuiFlexGroup>
        <EuiFlexItem>
          <EuiButton fill>Buttons will widen</EuiButton>
        </EuiFlexItem>
        <EuiFlexItem>
          <div>
            <EuiButton fill>Unless you wrap them</EuiButton>
          </div>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PanelsInItems: Story = {
  render: () => (
    <EuiFlexGroup>
      <EuiFlexItem>
        <EuiPanel>Grows to the height of its item</EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiPanel grow={false}>Keeps its content height</EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <div>Taller item</div>
        <div>with several</div>
        <div>lines of content</div>
        <div>that sets the</div>
        <div>height of the group</div>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const ProportionalWidths: Story = {
  render: () => (
    <EuiFlexGroup>
      <EuiFlexItem grow={1}>Grow 1</EuiFlexItem>
      <EuiFlexItem grow={2}>Grow 2</EuiFlexItem>
      <EuiFlexItem grow={3}>Grow 3</EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};
