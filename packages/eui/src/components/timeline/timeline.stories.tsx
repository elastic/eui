/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiTimeline, EuiTimelineProps, GUTTER_SIZES } from './timeline';

const meta: Meta<EuiTimelineProps> = {
  title: 'Display/EuiTimeline/EuiTimeline',
  component: EuiTimeline,
  args: {
    gutterSize: 'xl',
  },
};

export default meta;
type Story = StoryObj<EuiTimelineProps>;

export const Playground: Story = {
  args: {
    items: [
      {
        icon: 'pencil',
        children: 'Project renamed to "Revenue Dashboard".',
      },
      {
        icon: 'mail',
        children: (
          <>
            <strong>dev@elastic.co</strong> was invited to the project.
          </>
        ),
      },
      {
        icon: 'folder',
        children: 'The project was archived.',
      },
    ],
  },
};

export const Documentation: Story = {
  args: { gutterSize: 'xl' },
  argTypes: {
    gutterSize: { control: 'select', options: GUTTER_SIZES },
  },
  render: ({ gutterSize }: EuiTimelineProps) => (
    <EuiTimeline
      aria-label="Project timeline"
      gutterSize={gutterSize}
      items={[
        {
          icon: 'mail',
          iconAriaLabel: 'Invitation',
          children: 'dev@elastic.co was invited to the project.',
        },
        {
          icon: 'pencil',
          iconAriaLabel: 'Edited',
          children: 'The project was renamed to Revenue Dashboard.',
        },
        {
          icon: 'folder',
          iconAriaLabel: 'Archived',
          children: 'The project was archived.',
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const HighContrast: Story = {
  ...Playground,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};
