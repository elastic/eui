/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { TITLE_SIZES } from '../title/title';

import { ALIGNMENTS, EuiStat, EuiStatProps } from './stat';

const meta: Meta<EuiStatProps> = {
  title: 'Display/EuiStat',
  component: EuiStat,
  argTypes: {
    title: { control: 'text' },
  },
  args: {
    textAlign: 'left',
    titleColor: 'default',
    titleSize: 'l',
    titleElement: 'p',
    descriptionElement: 'p',
    isLoading: false,
    reverse: false,
  },
};

export default meta;
type Story = StoryObj<EuiStatProps>;

export const Playground: Story = {
  args: {
    title: '999,999',
    description: 'description',
  },
};

export const Documentation: Story = {
  args: { isLoading: false, reverse: false, textAlign: 'left', titleSize: 'l' },
  argTypes: {
    isLoading: { control: 'boolean' },
    reverse: { control: 'boolean' },
    textAlign: { control: 'select', options: ALIGNMENTS },
    titleSize: { control: 'select', options: TITLE_SIZES },
  },
  render: ({ isLoading, reverse, textAlign, titleSize }: EuiStatProps) => (
    <EuiStat
      description="Total people"
      isLoading={isLoading}
      reverse={reverse}
      textAlign={textAlign}
      title="7,600 mm"
      titleSize={titleSize}
    />
  ),
  parameters: { vrt: { skip: true } },
};
