/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { hideStorybookControls } from '../../../.storybook/utils';
import { EuiFlexGroup } from '../flex';
import { EuiTitle, EuiTitleProps, TEXT_TRANSFORM, TITLE_SIZES } from './title';

const meta: Meta<EuiTitleProps> = {
  title: 'Display/EuiTitle',
  component: EuiTitle,
  argTypes: {
    size: {
      control: 'select',
      options: TITLE_SIZES, // re-adding manually to ensure proper sorting
    },
    textTransform: {
      control: 'radio',
      options: [undefined, ...TEXT_TRANSFORM],
    },
  },
  args: {
    size: 'm',
  },
};
hideStorybookControls(meta, ['aria-label']);

export default meta;
type Story = StoryObj<EuiTitleProps>;

export const Playground: Story = {
  args: {
    children: <h2>Lorem ipsum dolor sit</h2>,
  },
};

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      disable: true,
    },
  },
  render: (args) => (
    <EuiFlexGroup direction="column" gutterSize="m">
      {TITLE_SIZES.map((size) => (
        <EuiTitle key={size} {...args} size={size}>
          <h2>{`Lorem ipsum dolor sit (${size})`}</h2>
        </EuiTitle>
      ))}
    </EuiFlexGroup>
  ),
};
