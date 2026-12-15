/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiInlineEditText, EuiInlineEditTextProps } from './inline_edit_text';
import React, { useState } from 'react';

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
  argTypes: {
    isReadOnly: { control: 'boolean' },
    size: { control: 'select', options: ['xs', 's', 'm'] },
    startWithEditOpen: { control: 'boolean' },
  },
};

export const EditMode: Story = {
  args: {
    defaultValue: 'Hello World!',
    inputAriaLabel: 'Edit text inline',
    startWithEditOpen: true,
  },
};

export const Validation: Story = {
  render: function Render(_args: EuiInlineEditTextProps) {
    const [errors, setErrors] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    return (
      <EuiInlineEditText
        defaultValue="Hello World!"
        editModeProps={{ formRowProps: { error: errors } }}
        inputAriaLabel="Edit text inline with validation"
        isInvalid={errors.length > 0}
        isLoading={isLoading}
        onSave={async (value) => {
          if (!value) {
            setErrors(['Enter some text.']);
            return false;
          }
          if (value.length > 20) {
            setErrors(['Use 20 characters or fewer.']);
            return false;
          }

          setErrors([]);
          setIsLoading(true);
          await new Promise((resolve) => setTimeout(resolve, 1000));
          setIsLoading(false);
          return true;
        }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Controlled: Story = {
  render: function Render(_args: EuiInlineEditTextProps) {
    const [value, setValue] = useState('Hello World!');

    return (
      <EuiInlineEditText
        inputAriaLabel="Edit text inline"
        onCancel={(previousValue) => setValue(previousValue)}
        onChange={(event) => {
          if (event.target instanceof HTMLInputElement) {
            setValue(event.target.value);
          }
        }}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Placeholder: Story = {
  args: {
    defaultValue: '',
    inputAriaLabel: 'Edit description inline',
    placeholder: 'Add a description',
  },
  parameters: { vrt: { skip: true } },
};

export const CustomizedModes: Story = {
  render: (_args: EuiInlineEditTextProps) => (
    <EuiInlineEditText
      defaultValue="Hello World!"
      editModeProps={{
        formRowProps: { helpText: 'Press Enter to save.' },
        inputProps: { prepend: 'Name' },
      }}
      inputAriaLabel="Edit text inline"
      readModeProps={{ color: 'success', iconSide: 'left' }}
    />
  ),
  parameters: { vrt: { skip: true } },
};
