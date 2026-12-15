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
import { EuiTextArea, EuiTextAreaProps, RESIZE } from './text_area';
import { EuiButtonIcon } from '../../button';
import { EuiFormRow } from '../form_row';

const meta: Meta<EuiTextAreaProps> = {
  title: 'Forms/EuiTextArea',
  component: EuiTextArea,
  args: {
    fullWidth: false,
    resize: 'vertical',
    // set up for easier testing/QA
    isLoading: false,
    isInvalid: false,
    isClearable: false,
    compressed: false,
    icon: '',
    id: '',
    name: '',
    placeholder: '',
  },
};
// adding onChange for visibility
enableFunctionToggleControls(meta, ['onChange']);
disableStorybookControls(meta, ['inputRef']);

export default meta;
type Story = StoryObj<EuiTextAreaProps>;

export const Playground: Story = {};

export const IconShape: Story = {
  parameters: {
    controls: {
      include: ['icon'],
    },
  },
  args: {
    icon: {
      type: 'faceHappy',
      side: 'right',
      color: 'success',
    },
  },
};

export const Layers: Story = {
  tags: ['vrt-only'],
  render: (args) => (
    <div
      css={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      <EuiTextArea {...args} fullWidth autoFocus />
      <div
        css={({ euiTheme }) => ({
          position: 'absolute',
          right: euiTheme.size.s,
          bottom: euiTheme.size.s,
        })}
      >
        <EuiButtonIcon
          iconType="chevronSingleRight"
          color="primary"
          display="base"
        />
      </div>
    </div>
  ),
};

export const Basic: Story = {
  args: {
    compressed: false,
    isInvalid: false,
    isLoading: false,
    resize: 'vertical',
  },
  argTypes: {
    compressed: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    resize: { control: 'select', options: RESIZE },
  },
  render: ({ compressed, isInvalid, isLoading, resize }: EuiTextAreaProps) => (
    <EuiTextArea
      aria-label="Use aria labels when no actual label is in use"
      compressed={compressed}
      isInvalid={isInvalid}
      isLoading={isLoading}
      placeholder="Placeholder text"
      resize={resize}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithLabel: Story = {
  render: () => (
    <EuiFormRow
      label="Description"
      helpText="Describe what this case is about in a few sentences."
    >
      <EuiTextArea placeholder="Describe the case" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const Invalid: Story = {
  render: () => (
    <EuiFormRow
      label="Description"
      isInvalid
      error="Description must be at least 20 characters."
    >
      <EuiTextArea isInvalid defaultValue="Too short" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const ClearableWithIcon: Story = {
  render: () => (
    <EuiTextArea
      aria-label="Notes"
      defaultValue="Some notes"
      icon="document"
      isClearable
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  args: { fullWidth: true, compressed: false },
  argTypes: {
    fullWidth: { control: 'boolean' },
    compressed: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};
