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

import { EuiSelect, EuiSelectProps } from './select';
import { EuiFormAppend, EuiFormPrepend } from '../form_control_layout';

const meta: Meta<EuiSelectProps> = {
  title: 'Forms/EuiSelect',
  component: EuiSelect,
  parameters: {
    controls: {
      // Excude onMouseUp from controls, as it's not a terribly useful prop to document
      exclude: ['onMouseUp'],
    },
  },
  argTypes: {
    append: {
      control: 'radio',
      options: [undefined, 'icon', 'text'],
      mapping: {
        icon: <EuiFormAppend iconLeft="faceHappy" />,
        text: 'Appended',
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
    compressed: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
  args: {
    fullWidth: false,
    isLoading: false,
    hasNoInitialSelection: false,
    compressed: false,
    // set up for easier testing/QA
    isInvalid: false,
    disabled: false,
    id: '',
    name: '',
  },
};
// adding onChange for visibility
enableFunctionToggleControls(meta, ['onChange']);
disableStorybookControls(meta, ['inputRef']);

export default meta;
type Story = StoryObj<EuiSelectProps>;

export const Playground: Story = {
  args: {
    defaultValue: 'option-2',
    options: [
      { value: 'option-1', text: 'Option 1' },
      { value: 'option-2', text: 'Option 2' },
      { value: 'option-3', text: 'Option 3' },
    ],
  },
};

export const NoInitialSelection: Story = {
  args: {
    hasNoInitialSelection: true,
    options: [
      { value: 'option-1', text: 'Option 1' },
      { value: 'option-2', text: 'Option 2' },
      { value: 'option-3', text: 'Option 3' },
    ],
  },
  argTypes: {
    hasNoInitialSelection: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};

export const WithPrependAndAppend: Story = {
  args: {
    append: 'per page',
    defaultValue: '25',
    options: [
      { value: '10', text: '10' },
      { value: '25', text: '25' },
      { value: '50', text: '50' },
    ],
    prepend: 'Show',
  },
  parameters: { vrt: { skip: true } },
};

export const States: Story = {
  args: {
    compressed: false,
    defaultValue: 'option-2',
    disabled: false,
    isInvalid: false,
    isLoading: false,
    options: [
      { value: 'option-1', text: 'Option 1' },
      { value: 'option-2', text: 'Option 2' },
      { value: 'option-3', text: 'Option 3' },
    ],
  },
  argTypes: {
    disabled: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  args: {
    defaultValue: 'option-2',
    fullWidth: true,
    options: [
      { value: 'option-1', text: 'Option 1' },
      { value: 'option-2', text: 'Option 2' },
      { value: 'option-3', text: 'Option 3' },
    ],
  },
  argTypes: {
    fullWidth: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};
