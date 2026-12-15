/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { disableStorybookControls } from '../../../.storybook/utils';

import { useEuiTheme } from '../../services';
import { EuiAspectRatio, EuiAspectRatioProps } from './aspect_ratio';

const meta: Meta<EuiAspectRatioProps> = {
  title: 'Display/EuiAspectRatio',
  component: EuiAspectRatio,
};

export default meta;
type Story = StoryObj<EuiAspectRatioProps>;

export const Playground: Story = {
  args: {
    height: 9,
    width: 16,
    maxWidth: '100%',
    children: (
      <div
        style={{
          backgroundColor: 'gray',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        Resize the demo window
      </div>
    ),
  },
  argTypes: {
    height: { control: 'number' },
    width: { control: 'number' },
  },
};
disableStorybookControls(Playground, ['children']);

export const MaxWidth: Story = {
  render: function Render(_args: EuiAspectRatioProps) {
    const { euiTheme } = useEuiTheme();

    return (
      <EuiAspectRatio height={9} maxWidth={300} width={16}>
        <div
          style={{
            backgroundColor: euiTheme.colors.backgroundBaseSubdued,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          Max width of 300px
        </div>
      </EuiAspectRatio>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Embed: Story = {
  args: {
    height: 9,
    width: 16,
    maxWidth: 500,
    children: (
      <iframe
        title="Elastic video"
        src="https://www.youtube.com/embed/ldsWEiaBwNo"
        frameBorder="0"
        allowFullScreen
      />
    ),
  },
  parameters: { vrt: { skip: true } },
};
disableStorybookControls(Embed, ['children']);
