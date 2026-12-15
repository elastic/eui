/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFlexGroup, EuiFlexItem } from '../flex';

import { EuiLoadingChart, EuiLoadingChartProps, SIZES } from './loading_chart';

const meta: Meta<EuiLoadingChartProps> = {
  title: 'Display/EuiLoadingChart',
  component: EuiLoadingChart,
  args: {
    size: 'm',
  },
};

export default meta;
type Story = StoryObj<EuiLoadingChartProps>;

export const Playground: Story = {
  argTypes: {
    size: { control: 'select', options: SIZES },
  },
};

export const Sizes: Story = {
  render: (_args: EuiLoadingChartProps) => (
    <EuiFlexGroup gutterSize="xl" responsive={false} alignItems="center">
      <EuiFlexItem grow={false}>
        <EuiLoadingChart size="m" />
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLoadingChart size="l" />
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLoadingChart size="xl" />
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};
