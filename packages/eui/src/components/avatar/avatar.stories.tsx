/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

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
    size: { control: 'select', options: SIZES },
    type: { control: 'select', options: TYPES },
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

export const Initials: Story = {
  args: {
    name: 'Cat Stevens',
    casing: 'uppercase',
    initialsLength: 2,
  },
  argTypes: {
    casing: { control: 'select', options: ['uppercase', 'lowercase', 'none'] },
    initialsLength: { control: 'select', options: [1, 2] },
  },
  parameters: { vrt: { skip: true } },
};

export const WithImage: Story = {
  args: {
    name: 'Jellyfish',
    imageUrl:
      'https://images.unsplash.com/photo-1650253618249-fb0d32d3865c?w=200&h=200&fit=crop&q=60',
  },
  parameters: { vrt: { skip: true } },
};

export const WithIcon: Story = {
  args: {
    name: 'Kibana',
    iconType: 'logoKibana',
    iconColor: null,
    color: 'plain',
  },
  parameters: { vrt: { skip: true } },
};

export const CustomColorAndSize: Story = {
  args: {
    name: 'Hello World',
    color: '#6dccb1',
    size: 'xl',
  },
  argTypes: {
    color: { control: 'text' },
    size: { control: 'select', options: SIZES },
  },
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: {
    name: 'Hello World',
    isDisabled: true,
  },
  argTypes: {
    isDisabled: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};
