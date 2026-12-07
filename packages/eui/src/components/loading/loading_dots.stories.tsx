/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiAvatar } from '../avatar';
import { EuiButton } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';

import {
  EuiLoadingDots,
  EuiLoadingDotsProps,
  SIZES,
  TYPES,
} from './loading_dots';

const SettledAvatar = () => (
  <EuiAvatar name="NI" initials="NI" color="#8144CC" />
);

const meta: Meta<EuiLoadingDotsProps> = {
  title: 'Display/EuiLoadingDots',
  component: EuiLoadingDots,
  argTypes: {
    'aria-label': {
      control: 'text',
      description:
        'Accessible name while loading. Also used to announce completion and to name the settled logo, use this to say what is loading.',
    },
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
type Story = StoryObj<EuiLoadingDotsProps>;

export const Playground: Story = {
  render: (args) => (
    <EuiLoadingDots {...args}>
      <SettledAvatar />
    </EuiLoadingDots>
  ),
};

export const Settled: Story = {
  args: {
    isLoading: false,
  },
  render: (args) => (
    <EuiLoadingDots {...args}>
      <SettledAvatar />
    </EuiLoadingDots>
  ),
};

/**
 * For testing with a screen reader. Toggling to finished should announce
 * "Elastic agent finished" and "Loading finished" once each loader settles.
 */
export const IsLoading: Story = {
  parameters: {
    // for manual testing only (e.g. screen readers)
    vrt: { skip: true },
  },
  render: function Render(args) {
    const [isLoading, setIsLoading] = useState(true);

    return (
      <EuiFlexGroup direction="column" gutterSize="l" alignItems="flexStart">
        <EuiFlexItem grow={false}>
          <EuiButton onClick={() => setIsLoading((current) => !current)}>
            {isLoading ? 'Finish loading' : 'Start loading'}
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexGroup alignItems="center" gutterSize="xl">
          <EuiFlexItem grow={false}>
            <EuiLoadingDots
              {...args}
              type="elastic"
              aria-label="Elastic agent"
              isLoading={isLoading}
            />
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiLoadingDots {...args} type="default" isLoading={isLoading}>
              <EuiAvatar name="Agent" initials="AG" color="#8144CC" />
            </EuiLoadingDots>
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiFlexGroup>
    );
  },
};

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  render: (args) => (
    <EuiFlexGroup direction="column" gutterSize="xl">
      <EuiFlexGroup alignItems="center" gutterSize="xl">
        {SIZES.map((size) => (
          <EuiFlexItem grow={false} key={`elastic-${size}`}>
            <EuiLoadingDots {...args} type="elastic" size={size} />
          </EuiFlexItem>
        ))}
      </EuiFlexGroup>
      <EuiFlexGroup alignItems="center" gutterSize="xl">
        {SIZES.map((size) => (
          <EuiFlexItem grow={false} key={`default-${size}`}>
            <EuiLoadingDots {...args} type="default" size={size}>
              <SettledAvatar />
            </EuiLoadingDots>
          </EuiFlexItem>
        ))}
      </EuiFlexGroup>
    </EuiFlexGroup>
  ),
};
