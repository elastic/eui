/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiAvatar } from '../avatar';
import { EuiFlexGroup, EuiFlexItem } from '../flex';

import {
  EuiAgenticLoader,
  EuiAgenticLoaderProps,
  SIZES,
  TYPES,
} from './agentic_loader';

const SettledAvatar = () => (
  <EuiAvatar name="NI" initials="NI" color="#8144CC" />
);

const meta: Meta<EuiAgenticLoaderProps> = {
  title: 'Display/EuiAgenticLoader',
  component: EuiAgenticLoader,
  argTypes: {
    type: {
      control: 'radio',
      options: [...TYPES],
    },
    size: {
      control: 'radio',
      options: [...SIZES],
    },
    children: { control: false },
  },
  args: {
    type: 'elastic',
    size: 'l',
    isLoading: true,
    dotsDuration: 3000,
  },
};

export default meta;
type Story = StoryObj<EuiAgenticLoaderProps>;

export const Playground: Story = {
  render: (args) => (
    <EuiAgenticLoader {...args}>
      <SettledAvatar />
    </EuiAgenticLoader>
  ),
};

export const Settled: Story = {
  args: {
    isLoading: false,
  },
  render: (args) => (
    <EuiAgenticLoader {...args}>
      <SettledAvatar />
    </EuiAgenticLoader>
  ),
};

export const Types: Story = {
  render: (args) => (
    <EuiFlexGroup direction="column" gutterSize="xl">
      <EuiFlexGroup alignItems="center" gutterSize="xl">
        {SIZES.map((size) => (
          <EuiFlexItem grow={false} key={`elastic-${size}`}>
            <EuiAgenticLoader {...args} type="elastic" size={size} />
          </EuiFlexItem>
        ))}
      </EuiFlexGroup>
      <EuiFlexGroup alignItems="center" gutterSize="xl">
        {SIZES.map((size) => (
          <EuiFlexItem grow={false} key={`default-${size}`}>
            <EuiAgenticLoader {...args} type="default" size={size}>
              <SettledAvatar />
            </EuiAgenticLoader>
          </EuiFlexItem>
        ))}
      </EuiFlexGroup>
    </EuiFlexGroup>
  ),
};
