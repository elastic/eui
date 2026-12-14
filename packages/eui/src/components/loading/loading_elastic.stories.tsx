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
  EuiLoadingElastic,
  EuiLoadingElasticProps,
  SIZES,
} from './loading_elastic';

const meta: Meta<EuiLoadingElasticProps> = {
  title: 'Display/EuiLoadingElastic',
  component: EuiLoadingElastic,
  args: {
    size: 'm',
  },
};

export default meta;
type Story = StoryObj<EuiLoadingElasticProps>;

export const Playground: Story = {};

export const Documentation: Story = {
  args: { size: 'xl' },
  argTypes: {
    size: { control: 'select', options: SIZES },
  },
  render: ({ size }: EuiLoadingElasticProps) => (
    <EuiLoadingElastic size={size} />
  ),
  parameters: { vrt: { skip: true } },
};
