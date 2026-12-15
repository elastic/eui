/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  disableStorybookControls,
  moveStorybookControlsToCategory,
} from '../../../../.storybook/utils';

import { EuiFormControlLayoutDelimited } from '../form_control_layout';
import { EuiFormRow } from '../form_row';
import { EuiFieldNumber, EuiFieldNumberProps } from './field_number';
import React from 'react';

const meta: Meta<EuiFieldNumberProps> = {
  title: 'Forms/EuiFieldNumber',
  component: EuiFieldNumber,
  argTypes: {
    step: { control: 'number' },
    // For quicker/easier QA
    icon: { control: 'text' },
    prepend: { control: 'text' },
    append: { control: 'text' },
  },
  args: {
    // Component defaults
    compressed: false,
    fullWidth: false,
    isInvalid: false,
    isLoading: false,
    disabled: false,
    readOnly: false,
    controlOnly: false,
    // Added for easier testing
    placeholder: '0',
    id: '',
    name: '',
  },
};

export default meta;
type Story = StoryObj<EuiFieldNumberProps>;
disableStorybookControls(meta, ['inputRef']);

export const Playground: Story = {};

export const ControlledComponent: Story = {
  parameters: {
    controls: { include: ['max', 'min', 'onChange', 'step', 'value'] },
  },
  args: {
    value: 0,
  },
  argTypes: {
    value: { control: 'number' },
    onChange: () => {},
  },
};

export const IconShape: Story = {
  parameters: {
    controls: {
      include: [
        'icon',
        'compressed',
        'fullWidth',
        'prepend',
        'append',
        'isInvalid',
        'isLoading',
        'disabled',
        'readOnly',
      ],
    },
  },
  argTypes: { icon: { control: 'object' } },
  args: { icon: { type: 'warning', color: 'warning', side: 'left' } },
};
// Move other props below the icon prop
moveStorybookControlsToCategory(IconShape, [
  'compressed',
  'fullWidth',
  'isInvalid',
  'isLoading',
  'disabled',
  'readOnly',
  'prepend',
  'append',
]);

export const Basic: Story = {
  args: { compressed: false, isInvalid: false, isLoading: false },
  argTypes: {
    compressed: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
  render: ({ compressed, isInvalid, isLoading }: EuiFieldNumberProps) => (
    <EuiFieldNumber
      aria-label="Use aria labels when no actual label is in use"
      compressed={compressed}
      isInvalid={isInvalid}
      isLoading={isLoading}
      placeholder="Placeholder text"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithMinMaxStep: Story = {
  render: (_args: EuiFieldNumberProps) => (
    <EuiFieldNumber aria-label="Quantity" max={10} min={0} step={2} />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithFormRow: Story = {
  render: (_args: EuiFieldNumberProps) => (
    <EuiFormRow
      label="Quantity"
      helpText="Enter a whole number between 1 and 10."
    >
      <EuiFieldNumber max={10} min={1} />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const AttachedContent: Story = {
  render: (_args: EuiFieldNumberProps) => (
    <EuiFieldNumber
      append="px"
      aria-label="Width"
      icon="editorItemAlignLeft"
      prepend="Width"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  render: (_args: EuiFieldNumberProps) => (
    <EuiFieldNumber aria-label="Quantity" fullWidth />
  ),
  parameters: { vrt: { skip: true } },
};

export const InsideDelimitedLayout: Story = {
  render: (_args: EuiFieldNumberProps) => (
    <EuiFormControlLayoutDelimited
      endControl={
        <EuiFieldNumber aria-label="Maximum" controlOnly placeholder="100" />
      }
      startControl={
        <EuiFieldNumber aria-label="Minimum" controlOnly placeholder="0" />
      }
    />
  ),
  parameters: { vrt: { skip: true } },
};
