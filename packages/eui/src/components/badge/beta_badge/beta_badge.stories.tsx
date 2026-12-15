/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiTitle } from '../../title';

import { EuiBetaBadge, EuiBetaBadgeProps, COLORS, SIZES } from './beta_badge';

const meta: Meta<EuiBetaBadgeProps> = {
  title: 'Display/EuiBetaBadge',
  component: EuiBetaBadge,
  argTypes: {
    iconType: { control: 'text' },
    tooltipContent: { control: 'text' },
  },
  args: {
    // Component defaults
    color: 'hollow',
    size: 'm',
    alignment: 'baseline',
    tooltipPosition: 'top',
  },
};

export default meta;
type Story = StoryObj<EuiBetaBadgeProps>;

export const Playground: Story = {
  args: {
    label: 'Beta',
  },
  render: (args: EuiBetaBadgeProps) => (
    // Prevent the inline badge from being cropped in VRT screenshots.
    <div css={{ display: 'inline-block' }}>
      <EuiBetaBadge {...args} />
    </div>
  ),
};

export const TitleAlignment: Story = {
  tags: ['vrt-only'],
  args: {
    label: 'Beta',
  },
  render: (args: EuiBetaBadgeProps) => (
    <EuiTitle size="s">
      <h1>
        Beta badges will also line up nicely with titles{' '}
        <EuiBetaBadge {...args} />
      </h1>
    </EuiTitle>
  ),
};

export const Basic: Story = {
  args: { color: 'hollow', label: 'Beta', size: 'm' },
  argTypes: {
    color: { control: 'select', options: COLORS },
    label: { control: 'text' },
    size: { control: 'select', options: SIZES },
  },
  render: ({ color, label, size }: EuiBetaBadgeProps) => (
    <EuiBetaBadge
      color={color}
      label={label}
      size={size}
      tooltipContent="This functionality is still under development and not ready for production usage."
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithIcon: Story = {
  args: {
    iconType: 'beta',
    label: 'Beta',
    tooltipContent:
      'This functionality is still under development and not ready for production usage.',
  },
  parameters: { vrt: { skip: true } },
};

export const Clickable: Story = {
  args: { href: 'https://www.elastic.co', label: 'Beta', target: '_blank' },
  parameters: { vrt: { skip: true } },
};

export const AlignedWithTitle: Story = {
  render: (_args: EuiBetaBadgeProps) => (
    <EuiTitle size="s">
      <h2>
        Cluster overview <EuiBetaBadge alignment="middle" label="Beta" />
      </h2>
    </EuiTitle>
  ),
  parameters: { vrt: { skip: true } },
};
