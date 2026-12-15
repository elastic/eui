/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiLoadingDots, EuiLoadingDotsProps, SIZES } from './loading_dots';

const meta: Meta<EuiLoadingDotsProps> = {
  title: 'Display/EuiLoadingDots',
  component: EuiLoadingDots,
};

export default meta;
type Story = StoryObj<EuiLoadingDotsProps>;

export const Basic: Story = {
  args: { isLoading: true, size: 'l' },
  argTypes: {
    isLoading: { control: 'boolean' },
    size: { control: 'select', options: [...SIZES] },
  },
  render: ({ isLoading, size }: EuiLoadingDotsProps) => (
    <EuiLoadingDots aria-label="Agent" isLoading={isLoading} size={size} />
  ),
  parameters: { vrt: { skip: true } },
};
