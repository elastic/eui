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

import { EuiFlexGroup } from '../flex';
import { EuiButton, EuiButtonEmpty, EuiButtonIcon } from '../button';
import { EuiFieldText } from '../form/field_text';
import { EuiTour, EuiTourProps } from './tour';
import { EuiTourStep } from './tour_step';

const meta: Meta<EuiTourProps> = {
  title: 'Display/EuiTour/EuiTour',
  component: EuiTour,
  parameters: {
    layout: 'fullscreen',
    codeSnippet: {
      // TODO: enable once render functions are supported
      skip: true,
    },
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
};

export default meta;
type Story = StoryObj<EuiTourProps>;

export const Playground: Story = {
  args: {
    initialState: {
      currentTourStep: 1,
      isTourActive: true,
      tourPopoverWidth: 300,
      tourSubtitle: '',
    },
    steps: [
      {
        title: 'Welcome!',
        content: 'Tour step content',
        step: 1,
        stepsTotal: 2,
        minWidth: 300,
        maxWidth: 600,
        decoration: 'beacon',
        children: <EuiButtonIcon iconType="question" />,
        onFinish: () => {},
        anchorPosition: 'downCenter',
      },
      {
        title: 'Goodbye!',
        content: 'Tour step content',
        step: 2,
        stepsTotal: 2,
        minWidth: 300,
        maxWidth: 600,
        decoration: 'beacon',
        children: <EuiButtonIcon iconType="popper" />,
        onFinish: () => {},
        anchorPosition: 'rightCenter',
      },
    ],
  },
  render: (args) => <StatefulTour {...args} />,
};

const StatefulTour = (props: EuiTourProps) => {
  return (
    <EuiTour {...props}>
      {(stepProps, actions, { currentTourStep, isTourActive }) => {
        const showNext = isTourActive && currentTourStep < stepProps.length;

        const handleIncrementStep = () => {
          actions.incrementStep();
          action('incrementStep')();
        };

        const handleFinishTour = () => {
          actions.finishTour();
          action('onFinish')();
        };

        return (
          <>
            {stepProps.map((props) => (
              <EuiTourStep
                {...props}
                onFinish={handleFinishTour}
                footerAction={
                  <EuiFlexGroup>
                    <EuiButton color="text" onClick={handleFinishTour}>
                      Finish Tour
                    </EuiButton>
                    {showNext && (
                      <EuiButton onClick={handleIncrementStep}>Next</EuiButton>
                    )}
                  </EuiFlexGroup>
                }
              />
            ))}
          </>
        );
      }}
    </EuiTour>
  );
};

export const WithRenderProp: Story = {
  render: () => (
    <EuiTour
      initialState={{
        currentTourStep: 1,
        isTourActive: true,
        tourPopoverWidth: 360,
        tourSubtitle: 'Demo tour',
      }}
      steps={[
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
      ]}
    >
      {([stepOne, stepTwo], actions) => (
        <EuiFlexGroup alignItems="flexStart" gutterSize="xl">
          <EuiTourStep
            {...stepOne}
            footerAction={
              <EuiButtonEmpty size="xs" onClick={actions.incrementStep}>
                Next
              </EuiButtonEmpty>
            }
          />
          <EuiTourStep {...stepTwo} onFinish={() => actions.finishTour()} />
        </EuiFlexGroup>
      )}
    </EuiTour>
  ),
  parameters: { vrt: { skip: true }, codeSnippet: { skip: false } },
};
