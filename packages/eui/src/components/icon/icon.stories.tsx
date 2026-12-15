/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  EuiIcon,
  EuiIconProps,
  TYPES as ICON_TYPES,
  SIZES as ICON_SIZES,
} from './icon';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { COLORS } from './named_colors';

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

export const Basic: Story = {
  args: {
    color: 'primary',
    size: 'm',
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: ICON_SIZES },
  },
  render: ({ color, size }: EuiIconProps) => (
    <EuiIcon color={color} size={size} title="Grid" type="grid" />
  ),
  parameters: { vrt: { skip: true } },
};

export const ElasticLogo: Story = {
  args: {
    type: 'logoElasticsearch',
    size: 'xl',
    title: 'Elasticsearch',
  },
  parameters: { vrt: { skip: true } },
};

export const AppLogo: Story = {
  args: {
    type: 'addDataApp',
    size: 'xl',
    title: 'Add data',
  },
  parameters: { vrt: { skip: true } },
};

export const MachineLearningIcon: Story = {
  args: {
    type: 'createSingleMetricJob',
    size: 'xl',
    title: 'Create single metric job',
  },
  parameters: { vrt: { skip: true } },
};

export const Sizes: Story = {
  args: {
    type: 'logoElasticsearch',
    size: 'xl',
    title: 'Elasticsearch',
  },
  argTypes: {
    size: { control: 'select', options: ICON_SIZES },
  },
  parameters: { vrt: { skip: true } },
};

export const Color: Story = {
  args: {
    type: 'brush',
    color: 'primary',
    title: 'Brush',
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
  },
  parameters: { vrt: { skip: true } },
};

export const CustomSvg: Story = {
  render: (_args: EuiIconProps) => {
    const Checkmark = (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M6 11.2 2.8 8l-1.1 1.1L6 13.4l8.3-8.3-1.1-1.1z" />
      </svg>
    );

    return (
      <EuiIcon aria-label="Done" type={Checkmark} color="success" size="xl" />
    );
  },
  parameters: { vrt: { skip: true } },
};
