/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiText } from '../text';
import { EuiSpacer, EuiSpacerProps, SIZES } from './spacer';

const meta: Meta<EuiSpacerProps> = {
  title: 'Layout/EuiSpacer',
  component: EuiSpacer,
  parameters: {
    codeSnippet: {
      resolveStoryElementOnly: true,
    },
  },
  decorators: [
    (Story, { args }) => (
      <div>
        <EuiText>
          <p>Observe the space created between this and the next text block.</p>
        </EuiText>
        <Story {...args} />
        <EuiText>
          <p>
            Observe the space created between this and the previous text block.
          </p>
        </EuiText>
      </div>
    ),
  ],
  args: {
    size: 'l',
  },
};

export default meta;
type Story = StoryObj<EuiSpacerProps>;

export const Playground: Story = {};

export const Documentation: Story = {
  args: { size: 'l' },
  argTypes: {
    size: { control: 'select', options: SIZES },
  },
  render: ({ size }: EuiSpacerProps) => <EuiSpacer size={size} />,
  parameters: { vrt: { skip: true } },
};
