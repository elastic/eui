/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import { EuiStepInterface } from './step';
import { EuiSteps, EuiStepsProps } from './steps';
import React from 'react';
import { EuiSubSteps } from './sub_steps';
import { EuiText } from '../text';

const steps: EuiStepInterface[] = [
  {
    title: 'Step 1',
    children: 'lorem ipsum',
  },
  {
    title: 'Step 2',
    children: 'lorem ipsum',
    status: 'current',
  },
  {
    title: 'Step 3',
    children: 'lorem ipsum',
    status: 'complete',
  },
  {
    title: 'Step 4',
    children: 'lorem ipsum',
    status: 'incomplete',
  },
  {
    title: 'Step 5',
    children: 'lorem ipsum',
    status: 'warning',
  },
  {
    title: 'Step 6',
    children: 'lorem ipsum',
    status: 'danger',
  },
  {
    title: 'Step 7',
    children: 'lorem ipsum',
    status: 'loading',
  },
  {
    title: 'Step 8',
    children: 'lorem ipsum',
    status: 'disabled',
  },
];

const meta: Meta<EuiStepsProps> = {
  title: 'Navigation/EuiSteps/EuiSteps',
  component: EuiSteps,
  args: {
    firstStepNumber: 1,
    headingElement: 'p',
    titleSize: 's',
  },
};
moveStorybookControlsToCategory(
  meta,
  ['headingElement', 'titleSize'],
  'EuiStep props'
);

export default meta;
type Story = StoryObj<EuiStepsProps>;

export const Playground: Story = {
  args: {
    steps,
  },
};

export const UnorderedSteps: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      include: ['steps', 'titleSize'],
    },
  },
  args: {
    steps,
    titleSize: 'xxs',
  },
};

export const HighContrast: Story = {
  ...Playground,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

export const Basic: Story = {
  args: { firstStepNumber: 1, titleSize: 's' },
  argTypes: {
    firstStepNumber: { control: 'number' },
    titleSize: { control: 'select', options: ['m', 's', 'xs', 'xxs'] },
  },
  render: ({ firstStepNumber, titleSize }: EuiStepsProps) => (
    <EuiSteps
      firstStepNumber={firstStepNumber}
      steps={[
        {
          title: 'Step 1',
          children: (
            <EuiText>
              <p>Do this first</p>
            </EuiText>
          ),
        },
        {
          title: 'Step 2',
          children: (
            <EuiText>
              <p>Then this</p>
            </EuiText>
          ),
        },
      ]}
      titleSize={titleSize}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const NestedSteps: Story = {
  render: function Render() {
    const steps = [
      {
        title: 'Install the package',
        children: (
          <EuiText>
            <p>Complete these steps in order.</p>
            <EuiSubSteps>
              <ol>
                <li>Open a terminal.</li>
                <li>Run the install command.</li>
              </ol>
            </EuiSubSteps>
          </EuiText>
        ),
      },
      {
        title: 'Start the server',
        children: (
          <EuiText>
            <p>Run the start command.</p>
          </EuiText>
        ),
      },
    ];

    return <EuiSteps steps={steps} />;
  },
  parameters: { vrt: { skip: true } },
};

export const Status: Story = {
  render: (_args: EuiStepsProps) => (
    <EuiSteps
      headingElement="h2"
      steps={[
        {
          title: 'Create the index',
          status: 'complete',
          children: (
            <EuiText>
              <p>The index exists.</p>
            </EuiText>
          ),
        },
        {
          title: 'Import the data',
          status: 'current',
          children: (
            <EuiText>
              <p>Importing documents.</p>
            </EuiText>
          ),
        },
        {
          title: 'Verify the result',
          status: 'warning',
          children: (
            <EuiText>
              <p>Some documents were skipped.</p>
            </EuiText>
          ),
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const TitleSizes: Story = {
  render: (_args: EuiStepsProps) => (
    <EuiSteps
      steps={[
        {
          title: 'Uses the size of EuiSteps',
          children: (
            <EuiText>
              <p>This step inherits the extra small title.</p>
            </EuiText>
          ),
        },
        {
          title: 'Overrides the size',
          titleSize: 'm',
          children: (
            <EuiText>
              <p>This step sets its own title size.</p>
            </EuiText>
          ),
        },
      ]}
      titleSize="xs"
    />
  ),
  parameters: { vrt: { skip: true } },
};
