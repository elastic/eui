/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { hideStorybookControls } from '../../../.storybook/utils';
import { EuiPanel } from '../panel';
import { EuiSpacer } from '../spacer';
import { EuiSwitch } from '../form';
import { EuiText } from '../text';
import { EuiSkeletonText, EuiSkeletonTextProps } from './skeleton_text';

const meta: Meta<EuiSkeletonTextProps> = {
  title: 'Display/EuiSkeletonLoading/EuiSkeletonText',
  component: EuiSkeletonText,
  args: {
    isLoading: true,
    lines: 3,
    size: 'm',
    // set up for easier testing/QA
    announceLoadingStatus: false,
    announceLoadedStatus: true,
    ariaLiveProps: {},
    ariaWrapperProps: {},
  },
};
hideStorybookControls(meta, ['aria-label']);

export default meta;
type Story = StoryObj<EuiSkeletonTextProps>;

export const Playground: Story = {
  args: {
    contentAriaLabel: 'Example of skeleton content loading',
    children: <span>Content was loaded</span>,
  },
};

export const Documentation: Story = {
  args: { lines: 3, size: 'm' },
  argTypes: {
    lines: { control: 'number' },
    size: { control: 'select', options: ['xs', 's', 'm'] },
  },
  render: ({ lines, size }: EuiSkeletonTextProps) => (
    <EuiSkeletonText contentAriaLabel="Description" lines={lines} size={size} />
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationLoading: Story = {
  render: function Render(_args: EuiSkeletonTextProps) {
    const [isLoading, setIsLoading] = useState(true);

    return (
      <EuiPanel hasBorder>
        <EuiSwitch
          checked={!isLoading}
          compressed
          label="Content loaded"
          onChange={() => setIsLoading(!isLoading)}
        />
        <EuiSpacer size="m" />
        <EuiSkeletonText
          contentAriaLabel="Description"
          isLoading={isLoading}
          lines={3}
        >
          <EuiText size="s">
            <p>The content that replaces the skeleton.</p>
          </EuiText>
        </EuiSkeletonText>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};
