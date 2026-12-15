/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFlexItem } from './flex_item';
import {
  EuiFlexGrid,
  EuiFlexGridProps,
  ALIGN_ITEMS,
  GUTTER_SIZES,
} from './flex_grid';
import { EuiPanel } from '../panel';
import { useIsWithinBreakpoints } from '../../services';

const meta: Meta<EuiFlexGridProps> = {
  title: 'Layout/EuiFlexGrid',
  component: EuiFlexGrid,
  argTypes: {
    component: { control: 'text' },
  },
  args: {
    // Component defaults
    component: 'div',
    alignItems: 'stretch',
    direction: 'row',
    columns: 1,
    gutterSize: 'l',
    responsive: true,
  },
};

export default meta;
type Story = StoryObj<EuiFlexGridProps>;

const flexItem = (
  <EuiFlexItem
    css={{
      backgroundColor: 'rgba(0, 119, 204, 0.1)',
      ':first-child': { minHeight: '5em' },
    }}
  >
    Flex item
  </EuiFlexItem>
);

export const Playground: Story = {
  args: {
    children: [flexItem, flexItem, flexItem],
  },
};

export const Basic: Story = {
  args: { columns: 3, gutterSize: 'l' },
  argTypes: {
    columns: { control: 'select', options: [1, 2, 3, 4] },
    gutterSize: { control: 'select', options: GUTTER_SIZES },
  },
  render: ({ columns, gutterSize }: EuiFlexGridProps) => (
    <EuiFlexGrid columns={columns} gutterSize={gutterSize}>
      <EuiFlexItem>One</EuiFlexItem>
      <EuiFlexItem>Two</EuiFlexItem>
      <EuiFlexItem>Three</EuiFlexItem>
      <EuiFlexItem>Four</EuiFlexItem>
      <EuiFlexItem>Five</EuiFlexItem>
      <EuiFlexItem>Six</EuiFlexItem>
    </EuiFlexGrid>
  ),
  parameters: { vrt: { skip: true } },
};

export const Responsive: Story = {
  render: function Render(_args: EuiFlexGridProps) {
    const isMobile = useIsWithinBreakpoints(['xs', 's']);

    return (
      <EuiFlexGrid columns={isMobile ? 2 : 4} responsive={false}>
        <EuiFlexItem>One</EuiFlexItem>
        <EuiFlexItem>Two</EuiFlexItem>
        <EuiFlexItem>Three</EuiFlexItem>
        <EuiFlexItem>Four</EuiFlexItem>
        <EuiFlexItem>Five</EuiFlexItem>
        <EuiFlexItem>Six</EuiFlexItem>
      </EuiFlexGrid>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Align: Story = {
  args: { alignItems: 'center' },
  argTypes: {
    alignItems: { control: 'select', options: ALIGN_ITEMS },
  },
  render: ({ alignItems }: EuiFlexGridProps) => (
    <EuiFlexGrid alignItems={alignItems} columns={3}>
      <EuiFlexItem>
        <EuiPanel>Short</EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiPanel>
          A longer item
          <br />
          that spans
          <br />
          three lines
        </EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiPanel>Short</EuiPanel>
      </EuiFlexItem>
    </EuiFlexGrid>
  ),
  parameters: { vrt: { skip: true } },
};

export const ColumnDirection: Story = {
  args: { direction: 'column' },
  argTypes: {
    direction: { control: 'select', options: ['row', 'column'] },
  },
  render: ({ direction }: EuiFlexGridProps) => (
    <EuiFlexGrid columns={3} direction={direction}>
      <EuiFlexItem>One</EuiFlexItem>
      <EuiFlexItem>Two</EuiFlexItem>
      <EuiFlexItem>Three</EuiFlexItem>
      <EuiFlexItem>Four</EuiFlexItem>
      <EuiFlexItem>Five</EuiFlexItem>
      <EuiFlexItem>Six</EuiFlexItem>
    </EuiFlexGrid>
  ),
  parameters: { vrt: { skip: true } },
};
