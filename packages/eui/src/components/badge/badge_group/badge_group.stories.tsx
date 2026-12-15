/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiBadge } from '../badge';
import { EuiBadgeGroup, EuiBadgeGroupProps, GUTTER_SIZES } from './badge_group';
import { EuiPanel } from '../../panel';

const meta: Meta<EuiBadgeGroupProps> = {
  title: 'Display/EuiBadge/EuiBadgeGroup',
  component: EuiBadgeGroup,
  args: {
    // Component defaults
    gutterSize: 'xs',
  },
  argTypes: {
    gutterSize: { control: 'select', options: GUTTER_SIZES },
  },
};

export default meta;
type Story = StoryObj<EuiBadgeGroupProps>;

export const Playground: Story = {
  args: {
    children: (
      <>
        <EuiBadge>Badge</EuiBadge>
        <EuiBadge>Badge</EuiBadge>
        <EuiBadge>Badge</EuiBadge>
      </>
    ),
  },
};

export const Truncation: Story = {
  render: (_args: EuiBadgeGroupProps) => (
    <EuiPanel color="subdued" paddingSize="s" style={{ maxWidth: 240 }}>
      <EuiBadgeGroup>
        <EuiBadge>Production environment</EuiBadge>
        <EuiBadge color="primary">Logs and metrics from all regions</EuiBadge>
        <EuiBadge color="success">Healthy</EuiBadge>
      </EuiBadgeGroup>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};
