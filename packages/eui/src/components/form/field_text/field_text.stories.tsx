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
  moveStorybookControlsToCategory,
} from '../../../../.storybook/utils';

import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiFormRow } from '../form_row';
import { EuiFieldText, EuiFieldTextProps } from './field_text';

const meta: Meta<EuiFieldTextProps> = {
  title: 'Forms/EuiFieldText',
  component: EuiFieldText,
  argTypes: {
    // For quicker/easier QA
    icon: { control: 'text' },
    prepend: { control: 'text' },
    append: { control: 'text' },
    value: { control: 'text' },
    compressed: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isLoading: { control: 'boolean' },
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
    placeholder: 'EuiFieldText',
    id: '',
    name: '',
  },
};

export default meta;
type Story = StoryObj<EuiFieldTextProps>;
disableStorybookControls(meta, ['inputRef']);

export const Playground: Story = {};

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

export const AutoFill: Story = {
  parameters: {
    controls: { include: ['name', 'isInvalid'] },
    // Browser-native autofill styling, not reproducible in VRT
    vrt: { skip: true },
  },
  decorators: [
    (Story) => (
      <form action="#">
        In Chrome: Type any text, press Enter, then go back and select the
        autofill suggestion. Test light+dark mode as well as invalid state
        <br />
        <br />
        <Story />
      </form>
    ),
  ],
  args: {
    name: 'autofill-test',
  },
};

export const WithFormRow: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      label="Version"
      helpText="Use the major.minor format. You can use wildcards * to span over multiple versions."
    >
      <EuiFieldText name="version" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const Invalid: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      label="Version"
      isInvalid
      error="Use the major.minor format, for example 8.15."
    >
      <EuiFieldText isInvalid name="version" defaultValue="8" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithPrependAndAppend: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFieldText
      aria-label="Website"
      append=".com"
      icon="globe"
      prepend="https://"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  args: { 'aria-label': 'Full width field', fullWidth: true },
  parameters: { vrt: { skip: true } },
};

export const ReadOnlyAndDisabled: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFlexGroup gutterSize="s" responsive={false}>
      <EuiFlexItem>
        <EuiFieldText
          aria-label="Read only"
          defaultValue="Read only"
          readOnly
        />
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiFieldText aria-label="Disabled" defaultValue="Disabled" disabled />
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithPlaceholder: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow label="Phone number">
      <EuiFieldText placeholder="+33600000000" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};
