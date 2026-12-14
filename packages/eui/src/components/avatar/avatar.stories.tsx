/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiAvatar, EuiAvatarProps, SIZES, TYPES } from './avatar';

const meta: Meta<EuiAvatarProps> = {
  title: 'Display/EuiAvatar',
  component: EuiAvatar,
  argTypes: {
    initialsLength: {
      options: [undefined, 1, 2],
    },
    color: { control: 'text' },
    iconType: { control: 'text' },
    iconColor: { control: 'text' },
  },
  args: {
    // Component defaults
    casing: 'uppercase',
    size: 'm',
    type: 'user',
    isDisabled: false,
  },
};

export default meta;
type Story = StoryObj<EuiAvatarProps>;

export const Playground: Story = {
  args: {
    name: 'Hello World',
  },
};

export const Documentation: Story = {
  args: { size: 'l', type: 'user' },
  argTypes: {
    size: { control: 'select', options: SIZES },
    type: { control: 'select', options: TYPES },
  },
  render: ({ size, type }: EuiAvatarProps) => (
    <EuiAvatar name="Leonardo Dude" size={size} type={type} />
  ),
  parameters: { vrt: { skip: true } },
};
