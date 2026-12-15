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
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../../.storybook/utils';
import { EuiFieldPassword, EuiFieldPasswordProps } from './field_password';
import { EuiFormAppend, EuiFormPrepend } from '../form_control_layout';
import { EuiFormRow } from '../form_row';

const meta: Meta<EuiFieldPasswordProps> = {
  title: 'Forms/EuiFieldPassword',
  component: EuiFieldPassword,
  argTypes: {
    append: {
      control: 'radio',
      options: [undefined, 'icon', 'text', 'button'],
      mapping: {
        icon: <EuiFormAppend iconLeft="faceHappy" />,
        text: 'Appended',
        button: (
          <EuiFormAppend
            iconLeft="gear"
            aria-label="Settings"
            onClick={() => {}}
          />
        ),
        undefined: undefined,
      },
    },
    prepend: {
      control: 'radio',
      options: [undefined, 'icon', 'text'],
      mapping: {
        icon: <EuiFormPrepend iconLeft="faceHappy" />,
        text: 'Prepended',
        undefined: undefined,
      },
    },
  },
  args: {
    type: 'password',
    fullWidth: false,
    isLoading: false,
    compressed: false,
    // set up for easier testing/QA
    isInvalid: false,
    placeholder: '',
    id: '',
    name: '',
  },
};
enableFunctionToggleControls(meta, ['onChange']);
disableStorybookControls(meta, ['inputRef']);

export default meta;
type Story = StoryObj<EuiFieldPasswordProps>;

export const Playground: Story = {};

export const Basic: Story = {
  args: { compressed: false, isInvalid: false, type: 'dual' },
  argTypes: {
    compressed: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    type: { control: 'select', options: ['password', 'text', 'dual'] },
  },
  render: ({ compressed, isInvalid, type }: EuiFieldPasswordProps) => (
    <EuiFieldPassword
      aria-label="Password that can be toggled between hidden and shown"
      compressed={compressed}
      isInvalid={isInvalid}
      placeholder="Password"
      type={type}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithFormRow: Story = {
  render: (_args: EuiFieldPasswordProps) => (
    <EuiFormRow label="Password" helpText="Use at least 12 characters.">
      <EuiFieldPassword type="dual" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithPrependAndAppend: Story = {
  render: (_args: EuiFieldPasswordProps) => (
    <EuiFieldPassword
      aria-label="Password"
      prepend="Password"
      append={<EuiFormAppend label="min. 12 characters" />}
    />
  ),
  parameters: { vrt: { skip: true } },
};
