/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';

import { EuiAvatar } from '../avatar';
import { EuiButton } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { useEuiTheme } from '../../services';
import { VRT_VARIANT_ATTRIBUTE } from '../../../.storybook/vrt';

import {
  EuiLoadingDots,
  EuiLoadingDotsProps,
  SIZES,
  TYPES,
} from './loading_dots';

const SettledAvatar = () => (
  <EuiAvatar name="NI" initials="NI" color="#8144CC" />
);

// VRT emulates reduced motion, which switches the resting dots to a
// higher-contrast color. To ensure VRT matches the default render,
// this wrapper pins the regular color for the stories, unless a story opts out.
const StoryDecorator: Decorator = (Story, { parameters }) => {
  const { euiTheme } = useEuiTheme();

  return (
    <div style={{ padding: 8, width: 'fit-content' }}>
      <Story />
      {!parameters.showReducedMotionColor && (
        <style>{`
          html[${VRT_VARIANT_ATTRIBUTE}] #story-wrapper .euiLoadingDots {
            --euiLoadingDotsColor: ${euiTheme.colors.borderBasePlain};
          }
        `}</style>
      )}
    </div>
  );
};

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
    isLoading: { control: 'boolean' },
    isIndeterminate: { control: 'boolean' },
    children: { control: false },
  },
  args: {
    type: 'elastic',
    size: 'l',
    isLoading: true,
    isIndeterminate: false,
    dotsDuration: 3000,
  },
  decorators: [StoryDecorator],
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
        <EuiFlexGroup alignItems="center" gutterSize="xl" responsive={false}>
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

/**
 * VRT only.
 */

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  render: (args) => (
    <EuiFlexGroup direction="column" gutterSize="xl">
      <EuiFlexGroup alignItems="center" gutterSize="xl" responsive={false}>
        {SIZES.map((size) => (
          <EuiFlexItem grow={false} key={`elastic-${size}`}>
            <EuiLoadingDots {...args} type="elastic" size={size} />
          </EuiFlexItem>
        ))}
      </EuiFlexGroup>
      <EuiFlexGroup alignItems="center" gutterSize="xl" responsive={false}>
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

export const KitchenSinkHighContrast: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

/**
 * VRT runs with reduced motion, so the dot grid is static.
 * The resting dots will render using their reduced motion color styles.
 */
export const ReducedMotion: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  parameters: { showReducedMotionColor: true },
};

/**
 * VRT runs with reduced motion, so the animation never shows. This
 * story forces every dot to its color, to cover the per-dot colors and sizes.
 * It is not a real frame of the animation.
 */
export const DotColors: Story = {
  tags: ['vrt-only'],
  render: (args) => (
    <>
      <style>{`
        #story-wrapper .euiLoadingDots__dot {
          fill: var(--euiLoadingDotsTwinkleFill) !important;
        }
      `}</style>
      <EuiFlexGroup direction="column" gutterSize="xl">
        {TYPES.map((type) => (
          <EuiFlexGroup
            alignItems="center"
            gutterSize="xl"
            responsive={false}
            key={type}
          >
            {SIZES.map((size) => (
              <EuiFlexItem grow={false} key={`${type}-${size}`}>
                <EuiLoadingDots {...args} type={type} size={size}>
                  <SettledAvatar />
                </EuiLoadingDots>
              </EuiFlexItem>
            ))}
          </EuiFlexGroup>
        ))}
      </EuiFlexGroup>
    </>
  ),
};

export const Basic: Story = {
  args: { isLoading: true, size: 'l' },
  argTypes: {
    isLoading: { control: 'boolean' },
    size: { control: 'select', options: [...SIZES] },
  },
  render: ({ isLoading, size }: EuiLoadingDotsProps) => (
    <EuiLoadingDots aria-label="Agent" isLoading={isLoading} size={size} />
  ),
  parameters: { vrt: { skip: true } },
};

export const Indeterminate: Story = {
  args: { isIndeterminate: true },
  render: ({ isIndeterminate }: EuiLoadingDotsProps) => (
    <EuiLoadingDots
      aria-label="Waiting for a response"
      isIndeterminate={isIndeterminate}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithDotsDuration: Story = {
  args: { dotsDuration: 1000 },
  argTypes: {
    dotsDuration: { control: 'number' },
  },
  render: ({ dotsDuration }: EuiLoadingDotsProps) => (
    <EuiLoadingDots aria-label="Agent" dotsDuration={dotsDuration} />
  ),
  parameters: { vrt: { skip: true } },
};
