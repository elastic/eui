/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiInlineEditText, EuiInlineEditTextProps } from './inline_edit_text';

const meta: Meta<EuiInlineEditTextProps> = {
  title: 'Forms/EuiInlineEditText',
  component: EuiInlineEditText,
  // Component defaults
  args: {
    size: 'm',
  },
};

export default meta;
type Story = StoryObj<EuiInlineEditTextProps>;

export const Playground: Story = {
  args: {
    defaultValue: 'Hello World!',
    inputAriaLabel: 'Edit text inline',
  },
};

export const EditMode: Story = {
  args: {
    defaultValue: 'Hello World!',
    inputAriaLabel: 'Edit text inline',
    startWithEditOpen: true,
  },
};

export const Documentation: Story = {
  args: {
    isReadOnly: false,
    size: 'm',
    startWithEditOpen: false,
  },
  argTypes: {
    isReadOnly: { control: 'boolean' },
    size: { control: 'select', options: ['xs', 's', 'm'] },
    startWithEditOpen: { control: 'boolean' },
  },
  render: ({ isReadOnly, size, startWithEditOpen }: EuiInlineEditTextProps) => (
    <EuiInlineEditText
      defaultValue="Hello World!"
      inputAriaLabel="Edit text inline"
      isReadOnly={isReadOnly}
      size={size}
      startWithEditOpen={startWithEditOpen}
    />
  ),
  parameters: { vrt: { skip: true } },
};
