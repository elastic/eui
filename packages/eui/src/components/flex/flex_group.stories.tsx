/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiIcon } from '../icon';
import { EuiPanel } from '../panel';
import { EuiFlexItem } from './flex_item';
import {
  EuiFlexGroup,
  EuiFlexGroupProps,
  ALIGN_ITEMS,
  DIRECTIONS,
  GUTTER_SIZES,
  JUSTIFY_CONTENTS,
} from './flex_group';

const meta: Meta<EuiFlexGroupProps> = {
  title: 'Layout/EuiFlexGroup',
  component: EuiFlexGroup,
  argTypes: {
    justifyContent: { control: 'radio' },
  },
  args: {
    // Component defaults
    alignItems: 'stretch',
    justifyContent: 'flexStart',
    gutterSize: 'l',
    direction: 'row',
    component: 'div',
    responsive: true,
    wrap: false,
  },
};

export default meta;
type Story = StoryObj<EuiFlexGroupProps>;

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
  args: { alignItems: 'center', direction: 'row', gutterSize: 'm' },
  argTypes: {
    alignItems: { control: 'select', options: ALIGN_ITEMS },
    direction: { control: 'select', options: DIRECTIONS },
    gutterSize: { control: 'select', options: GUTTER_SIZES },
  },
  render: ({ alignItems, direction, gutterSize }: EuiFlexGroupProps) => (
    <EuiFlexGroup
      alignItems={alignItems}
      direction={direction}
      gutterSize={gutterSize}
    >
      <EuiFlexItem grow={false}>Fits its content</EuiFlexItem>
      <EuiFlexItem>Grows to fill the row</EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const NotResponsive: Story = {
  args: { responsive: false },
  argTypes: {
    responsive: { control: 'boolean' },
  },
  render: ({ responsive }: EuiFlexGroupProps) => (
    <EuiFlexGroup alignItems="center" gutterSize="s" responsive={responsive}>
      <EuiFlexItem grow={false}>
        <EuiIcon type="check" aria-hidden={true} />
      </EuiFlexItem>
      <EuiFlexItem>Changes saved</EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const JustifyAndAlign: Story = {
  args: { alignItems: 'center', justifyContent: 'spaceBetween' },
  argTypes: {
    alignItems: { control: 'select', options: ALIGN_ITEMS },
    justifyContent: { control: 'select', options: JUSTIFY_CONTENTS },
  },
  render: ({ alignItems, justifyContent }: EuiFlexGroupProps) => (
    <EuiFlexGroup alignItems={alignItems} justifyContent={justifyContent}>
      <EuiFlexItem grow={false}>
        <EuiPanel>Left</EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiPanel paddingSize="l">Right</EuiPanel>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Wrapping: Story = {
  args: { wrap: true },
  argTypes: {
    wrap: { control: 'boolean' },
  },
  render: ({ wrap }: EuiFlexGroupProps) => (
    <EuiFlexGroup wrap={wrap}>
      <EuiFlexItem css={{ minWidth: 300 }}>
        <EuiPanel>First</EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem css={{ minWidth: 300 }}>
        <EuiPanel>Second</EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem css={{ minWidth: 300 }}>
        <EuiPanel>Third</EuiPanel>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Nested: Story = {
  render: function Render(_args: EuiFlexGroupProps) {
    return (
      <EuiFlexGroup>
        <EuiFlexItem grow={false}>
          <EuiFlexGroup direction="column" gutterSize="s">
            <EuiFlexItem>
              <EuiPanel>Navigation</EuiPanel>
            </EuiFlexItem>
            <EuiFlexItem>
              <EuiPanel>Filters</EuiPanel>
            </EuiFlexItem>
          </EuiFlexGroup>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiPanel>Content</EuiPanel>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};
