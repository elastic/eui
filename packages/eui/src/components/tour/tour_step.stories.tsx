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
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../.storybook/utils';
import { EuiFlexGroup } from '../flex';
import { EuiButton, EuiButtonIcon } from '../button';
import { popoverAnchorPosition } from '../popover/popover';
import { EuiTourStep, EuiTourStepProps } from './tour_step';

const meta: Meta<EuiTourStepProps> = {
  title: 'Display/EuiTour/EuiTourStep',
  component: EuiTourStep,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story, { args }) => (
      <EuiFlexGroup
        alignItems="center"
        justifyContent="center"
        css={{
          blockSize: '100vh',
        }}
      >
        <Story {...args} />
      </EuiFlexGroup>
    ),
  ],
  argTypes: {
    content: { control: 'text' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
  },
  args: {
    anchorPosition: 'leftUp',
    isStepOpen: false,
    minWidth: 300,
    maxWidth: 600,
    step: 1,
    decoration: 'beacon',
    // set up for easier testing/QA
    subtitle: '',
  },
};
enableFunctionToggleControls(meta, ['onFinish']);
disableStorybookControls(meta, ['closePopover']);

export default meta;
type Story = StoryObj<EuiTourStepProps>;

export const Playground: Story = {
  args: {
    title: 'Welcome!',
    content: 'Tour step content',
    isStepOpen: true,
    stepsTotal: 3,
    children: <EuiButtonIcon iconType="question" />,
  },
};

export const Documentation: Story = {
  args: {
    anchorPosition: 'downLeft',
    content: 'Tour step content',
    title: 'Welcome!',
  },
  argTypes: {
    anchorPosition: { control: 'select', options: popoverAnchorPosition },
    content: { control: 'text' },
    title: { control: 'text' },
  },
  render: ({ anchorPosition, content, title }: EuiTourStepProps) => (
    <EuiTourStep
      anchorPosition={anchorPosition}
      content={content}
      isStepOpen
      onFinish={() => {}}
      step={1}
      stepsTotal={3}
      subtitle="Product tour"
      title={title}
    >
      <EuiButton>Target element</EuiButton>
    </EuiTourStep>
  ),
  parameters: { vrt: { skip: true } },
};
