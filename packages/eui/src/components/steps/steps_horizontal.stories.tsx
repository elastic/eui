/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import { EuiStepHorizontalProps } from './step_horizontal';
import {
  EuiStepsHorizontal,
  EuiStepsHorizontalProps,
  SIZES,
} from './steps_horizontal';

const onClick = action('onClick');

const steps: EuiStepHorizontalProps[] = [
  {
    title: 'Step 1',
    onClick,
  },
  {
    title: 'Step 2',
    status: 'current',
    onClick,
  },
  {
    title: 'Step 3',
    status: 'complete',
    onClick,
  },
  {
    title: 'Step 4',
    status: 'incomplete',
    onClick,
  },
  {
    title: 'Step 5',
    status: 'warning',
    onClick,
  },
  {
    title: 'Step 6',
    status: 'danger',
    onClick,
  },
  {
    title: 'Step 7',
    status: 'loading',
    onClick,
  },
  {
    title: 'Step 8',
    status: 'disabled',
    onClick,
  },
];

const meta: Meta<EuiStepsHorizontalProps> = {
  title: 'Navigation/EuiSteps/EuiStepsHorizontal',
  component: EuiStepsHorizontal,
  args: {
    size: 'm',
  },
};
moveStorybookControlsToCategory(meta, ['size'], 'EuiStepHorizontal props');

export default meta;
type Story = StoryObj<EuiStepsHorizontalProps>;

export const Playground: Story = {
  args: {
    steps,
  },
};

export const Documentation: Story = {
  args: { size: 'm' },
  argTypes: {
    size: { control: 'select', options: SIZES },
  },
  render: ({ size }: EuiStepsHorizontalProps) => (
    <EuiStepsHorizontal
      size={size}
      steps={[
        { title: 'Completed step 1', status: 'complete', onClick: () => {} },
        { title: 'Selected step 2', status: 'current', onClick: () => {} },
        { title: 'Incomplete step 3', onClick: () => {} },
        { title: 'Disabled step 4', status: 'disabled', onClick: () => {} },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const UnorderedSteps: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      include: ['steps', 'size'],
    },
  },
  args: {
    steps,
    size: 'xs',
  },
};

export const HighContrast: Story = {
  ...Playground,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};
