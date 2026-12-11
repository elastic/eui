/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiIcon, EuiIconProps, TYPES as ICON_TYPES } from './icon';
import { EuiFlexGroup, EuiFlexItem } from '../flex';

const meta: Meta<EuiIconProps> = {
  title: 'Display/EuiIcon',
  component: EuiIcon,
  argTypes: {
    color: { control: { type: 'text' } },
  },
  // Component defaults
  args: {
    type: 'accessibility',
    size: 'm',
  },
};

export default meta;
type Story = StoryObj<EuiIconProps>;

export const Playground: Story = {};

export const Documentation: Story = {
  render: (_args: EuiIconProps) => <EuiIcon type="grid" title="Grid" />,
  parameters: { vrt: { skip: true } },
};

export const AllIcons: Story = {
  tags: ['vrt-only'],
  parameters: {
    vrt: { skip: ['mobile'] },
  },
  render: () => (
    <EuiFlexGroup wrap gutterSize="s">
      {ICON_TYPES.map((iconType) => (
        <EuiFlexItem grow={false} key={iconType}>
          <EuiIcon type={iconType} size="m" title={iconType} />
        </EuiFlexItem>
      ))}
    </EuiFlexGroup>
  ),
};
