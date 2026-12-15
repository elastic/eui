/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  EuiInlineEditTitle,
  EuiInlineEditTitleProps,
  HEADINGS,
} from './inline_edit_title';
import React, { useState } from 'react';
import { TITLE_SIZES } from '../title/title';

const meta: Meta<EuiInlineEditTitleProps> = {
  title: 'Forms/EuiInlineEditTitle',
  component: EuiInlineEditTitle,
  // Component defaults
  args: {
    size: 'm',
  },
};

export default meta;
type Story = StoryObj<EuiInlineEditTitleProps>;

export const Playground: Story = {
  args: {
    heading: 'h1',
    defaultValue: 'Hello World!',
    inputAriaLabel: 'Edit title inline',
  },
  argTypes: {
    heading: { control: 'select', options: HEADINGS },
    isReadOnly: { control: 'boolean' },
    size: { control: 'select', options: TITLE_SIZES },
    startWithEditOpen: { control: 'boolean' },
  },
};

export const EditMode: Story = {
  args: {
    heading: 'h1',
    defaultValue: 'Hello World!',
    inputAriaLabel: 'Edit title inline',
    startWithEditOpen: true,
  },
};

export const Validation: Story = {
  render: function Render() {
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<string[]>([]);
    const isInvalid = errors.length > 0;

    return (
      <EuiInlineEditTitle
        defaultValue="Hello World!"
        editModeProps={{
          formRowProps: { error: errors },
          cancelButtonProps: { onClick: () => setErrors([]) },
          inputProps: { readOnly: isLoading },
        }}
        heading="h3"
        inputAriaLabel="This input will validate on save"
        isInvalid={isInvalid}
        isLoading={isLoading}
        onSave={async (value) => {
          if (!value) {
            setErrors(['Please enter a title.']);
            return false;
          }

          setErrors([]);
          setIsLoading(true);
          await new Promise((resolve) => setTimeout(resolve, 2000));
          setIsLoading(false);
          return true;
        }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithPlaceholder: Story = {
  render: (_args: EuiInlineEditTitleProps) => (
    <EuiInlineEditTitle
      defaultValue=""
      heading="h3"
      inputAriaLabel="Edit page title"
      placeholder="Set a page title"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const CustomModes: Story = {
  render: (_args: EuiInlineEditTitleProps) => (
    <EuiInlineEditTitle
      defaultValue="Hello World!"
      editModeProps={{
        formRowProps: { helpText: 'Press Enter to save.' },
        inputProps: { maxLength: 40 },
        saveButtonProps: { color: 'success' },
      }}
      heading="h3"
      inputAriaLabel="Edit title inline"
      readModeProps={{ color: 'primary' }}
    />
  ),
  parameters: { vrt: { skip: true } },
};
