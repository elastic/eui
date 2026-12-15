/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../.storybook/utils';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiButtonIcon, EuiButton, EuiButtonEmpty } from '../button';
import { EuiTourStep, EuiTourStepProps } from './tour_step';
import { EuiFieldText } from '../form/field_text';
import { popoverAnchorPosition } from '../popover/popover';
import { useEuiTour } from './useEuiTour';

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

export const Basic: Story = {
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

export const WithHook: Story = {
  render: function Render() {
    const [[stepOne, stepTwo], actions] = useEuiTour(
      [
        {
          anchor: '#tour-query',
          anchorPosition: 'rightUp',
          content: 'Type a query. It runs against the sample data.',
          onFinish: () => {},
          step: 1,
          stepsTotal: 2,
          title: 'Write a query',
        },
        {
          anchor: '#tour-save',
          anchorPosition: 'rightUp',
          content: 'Save the query to keep your changes.',
          onFinish: () => {},
          step: 2,
          stepsTotal: 2,
          title: 'Save',
        },
      ],
      {
        currentTourStep: 1,
        isTourActive: false,
        tourPopoverWidth: 360,
        tourSubtitle: 'Demo tour',
      }
    );

    return (
      <EuiFlexGroup direction="column" alignItems="flexStart">
        <EuiFlexItem grow={false}>
          <EuiButtonEmpty iconType="refresh" onClick={actions.resetTour}>
            Begin tour
          </EuiButtonEmpty>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiFieldText
            id="tour-query"
            aria-label="Query"
            placeholder="Query"
          />
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton id="tour-save" fill size="s">
            Save
          </EuiButton>
        </EuiFlexItem>
        <EuiTourStep
          {...stepOne}
          footerAction={
            <EuiButtonEmpty size="xs" onClick={actions.incrementStep}>
              Next
            </EuiButtonEmpty>
          }
        />
        <EuiTourStep {...stepTwo} />
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const GuidedTour: Story = {
  render: function Render() {
    const [[stepOne, stepTwo], actions] = useEuiTour(
      [
        {
          anchorPosition: 'downLeft',
          children: <EuiFieldText aria-label="Query" placeholder="Query" />,
          content: 'Type a query. It runs against the sample data.',
          onFinish: () => {},
          step: 1,
          stepsTotal: 2,
          title: 'Write a query',
        },
        {
          anchorPosition: 'downLeft',
          children: (
            <EuiButton fill size="s">
              Save
            </EuiButton>
          ),
          content: 'Save the query to keep your changes.',
          onFinish: () => {},
          step: 2,
          stepsTotal: 2,
          title: 'Save',
        },
      ],
      {
        currentTourStep: 1,
        isTourActive: true,
        tourPopoverWidth: 360,
        tourSubtitle: 'Demo tour',
      }
    );

    return (
      <EuiFlexGroup alignItems="flexStart" gutterSize="xl">
        <EuiFlexItem grow={false}>
          <EuiTourStep
            {...stepOne}
            footerAction={[
              <EuiButtonEmpty
                key="close"
                size="xs"
                onClick={() => actions.finishTour()}
              >
                Close tour
              </EuiButtonEmpty>,
              <EuiButton
                key="next"
                color="success"
                size="s"
                onClick={actions.incrementStep}
              >
                Next
              </EuiButton>,
            ]}
          />
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiTourStep
            {...stepTwo}
            footerAction={
              <EuiButton
                color="success"
                size="s"
                onClick={() => actions.finishTour()}
              >
                Finish tour
              </EuiButton>
            }
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const StandaloneSteps: Story = {
  render: function Render() {
    const [currentTourStep, setCurrentTourStep] = useState(1);

    return (
      <EuiFlexGroup alignItems="flexStart" gutterSize="xl">
        <EuiFlexItem grow={false}>
          <EuiTourStep
            anchorPosition="downLeft"
            content="Type a query. It runs against the sample data."
            footerAction={
              <EuiButtonEmpty size="xs" onClick={() => setCurrentTourStep(2)}>
                Next
              </EuiButtonEmpty>
            }
            isStepOpen={currentTourStep === 1}
            minWidth={300}
            onFinish={() => setCurrentTourStep(0)}
            step={1}
            stepsTotal={2}
            title="Write a query"
          >
            <EuiFieldText aria-label="Query" placeholder="Query" />
          </EuiTourStep>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiTourStep
            anchorPosition="downLeft"
            content="Save the query to keep your changes."
            isStepOpen={currentTourStep === 2}
            minWidth={300}
            onFinish={() => setCurrentTourStep(0)}
            step={2}
            stepsTotal={2}
            title="Save"
          >
            <EuiButton fill size="s">
              Save
            </EuiButton>
          </EuiTourStep>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ConciseStepContent: Story = {
  render: (_args: EuiTourStepProps) => (
    <EuiTourStep
      anchorPosition="downLeft"
      content="View hits for a particular day, the last year, or whatever time range contains your data."
      isStepOpen
      minWidth={300}
      onFinish={() => {}}
      step={2}
      stepsTotal={4}
      subtitle="View and search data"
      title="Adjust the time range"
    >
      <EuiButton>Time range</EuiButton>
    </EuiTourStep>
  ),
  parameters: { vrt: { skip: true } },
};

export const LengthyStepContent: Story = {
  render: (_args: EuiTourStepProps) => (
    <EuiTourStep
      anchorPosition="downLeft"
      content="Now try altering the scope of the date range. You can use the date picker's dropdown menu to select common, preformatted time ranges, or manually enter a custom date range of your own. You can also pick relative or absolute dates, set the range to refresh automatically, and save the range as a favorite."
      isStepOpen
      minWidth={300}
      onFinish={() => {}}
      step={2}
      stepsTotal={4}
      subtitle="View and search data"
      title="Alter the current date range"
    >
      <EuiButton>Time range</EuiButton>
    </EuiTourStep>
  ),
  parameters: { vrt: { skip: true } },
};
