/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiProgress, EuiProgressProps, COLORS, SIZES } from './progress';
import { EuiButton } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiPanel } from '../panel';
import { EuiSpacer } from '../spacer';

const meta: Meta<typeof EuiProgress> = {
  title: 'Display/EuiProgress',
  component: EuiProgress,
  decorators: [
    (Story) => (
      // Wrap in a fixed-width container to ensure a clear VRT snapshot
      <div style={{ width: 400 }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    color: { control: 'select', options: [...COLORS] },
    // for quicker/easier QA
    label: { control: 'text' },
    value: { control: 'number' },
    valueText: {
      control: 'radio',
      options: ['custom', 'true', 'false'],
      mapping: {
        custom: 'steps',
        true: true,
        false: false,
      },
    },
  },
  args: {
    color: 'success',
    size: 'm',
    position: 'static',
    valueText: false,
  },
};

export default meta;
type Story = StoryObj<typeof EuiProgress>;

export const Determinate: Story = {
  args: {
    label: '',
    value: 70,
    max: 100,
  },
};

export const Indeterminate: Story = {
  parameters: {
    controls: { include: ['color', 'position', 'size', 'aria-label'] },
  },
};

export const Documentation: Story = {
  args: {
    color: 'success',
    size: 'm',
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'select', options: SIZES },
  },
  render: ({ color, size }: EuiProgressProps) => (
    <EuiProgress
      color={color}
      label="Upload"
      max={100}
      size={size}
      value={70}
      valueText
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationIndeterminate: Story = {
  render: (_args: EuiProgressProps) => <EuiProgress color="success" size="m" />,
  parameters: { vrt: { skip: true } },
};

export const DocumentationChart: Story = {
  render: (_args: EuiProgressProps) => (
    <EuiPanel color="transparent" paddingSize="none" style={{ maxWidth: 240 }}>
      <EuiProgress
        color="success"
        label="Basic percentage"
        max={100}
        size="s"
        value={80}
        valueText
      />
      <EuiSpacer size="s" />
      <EuiProgress
        color="success"
        label="Another percentage"
        max={100}
        size="s"
        value={45}
        valueText
      />
      <EuiSpacer size="s" />
      <EuiProgress
        color="success"
        label="Custom valueText"
        max={100}
        size="s"
        value={40}
        valueText={<span>4,005,678</span>}
      />
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    ...Determinate.args,
    size: 'xs',
    color: 'primary',
  },
  render: (args) => <EuiProgress {...args} />,
};

export const DeterminateLoading: Story = {
  parameters: {
    controls: {
      include: ['label', 'value', 'valueText', 'max'],
    },
    codeSnippet: {
      resolveStoryElementOnly: true,
    },
    vrt: {
      // Stateful animated progress, value changes over time, non-deterministic
      skip: true,
    },
  },
  args: {
    label: 'Loading',
    value: 70,
    max: 100,
  },
  render: function Render(args) {
    const { value, valueText, max } = args;
    const maxValue = max ?? 100;
    const hasCustomValueText = valueText === 'steps';

    const [loading, setLoading] = useState<number>(
      typeof value === 'number'
        ? value
        : typeof value === 'string'
        ? parseInt(value)
        : 0
    );
    const [intervalId, setIntervalId] = useState<NodeJS.Timeout | undefined>(
      undefined
    );

    const cleanInterval = (id: NodeJS.Timeout | undefined) => {
      if (id !== undefined) {
        clearInterval(id);
        setIntervalId(undefined);
      }
    };

    useEffect(() => {
      if (loading >= maxValue) {
        cleanInterval(intervalId);
      }
    }, [intervalId, loading, maxValue]);

    useEffect(() => {
      return () => {
        clearInterval(intervalId);
      };
    }, [intervalId]);

    const increment = () => {
      setLoading((prev: number) => {
        if (prev >= maxValue) return 0;

        return prev + 10;
      });
    };

    const startLoading = () => {
      if (loading === 0 && intervalId === undefined) {
        const _intervalId = setInterval(() => increment(), 1000);

        setIntervalId(_intervalId);
      } else {
        setLoading(0);
        clearInterval(intervalId);
        setIntervalId(undefined);
      }
    };

    return (
      <EuiFlexGroup>
        <EuiFlexItem grow={false}>
          <EuiButton onClick={startLoading}>
            {loading === 0 ? 'Start' : 'Reset'}
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem>
          {/* casting due to ExclusiveUnion complexity */}
          <EuiProgress
            {...(args as typeof EuiProgress)}
            max={maxValue}
            value={loading}
            valueText={
              hasCustomValueText ? `${loading} ${valueText}` : valueText
            }
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
};
