/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiForm } from '../form';
import { EuiFormRow } from '../form_row';
import { EuiFieldText } from '../field_text';

import {
  EuiDescribedFormGroup,
  EuiDescribedFormGroupProps,
} from './described_form_group';
import { EuiFilePicker } from '../file_picker';
import { EuiSelect } from '../select';

const meta: Meta<EuiDescribedFormGroupProps> = {
  title: 'Forms/EuiForm/EuiDescribedFormGroup',
  component: EuiDescribedFormGroup,
  decorators: [
    (Story, { args }) => (
      <EuiForm component="form">
        <Story {...args} />
      </EuiForm>
    ),
  ],
  argTypes: {
    description: { control: 'text' },
  },
  args: {
    gutterSize: 'l',
    fullWidth: false,
    ratio: 'half',
    titleSize: 'xs',
    // set up for easier testing/QA
    description: '',
    descriptionFlexItemProps: {},
    fieldFlexItemProps: {},
  },
};

export default meta;
type Story = StoryObj<EuiDescribedFormGroupProps>;

export const Playground: Story = {
  args: {
    title: <h2>Form group title</h2>,
    description: 'Descriptions are wrapped in a small, subdued EuiTextBlock.',
    children: (
      <EuiFormRow label="Text field">
        <EuiFieldText name="first" />
      </EuiFormRow>
    ),
  },
};

export const ImplicitTitles: Story = {
  args: {
    title: <h2 id="titleId">Implicit titles</h2>,
    description: 'Use this pattern if the title and label are the same.',
    children: (
      <EuiFormRow helpText="Make sure to use aria-labelledby pointed at the title element">
        <EuiFieldText aria-labelledby="titleId" />
      </EuiFormRow>
    ),
  },
};

export const MultipleFields: Story = {
  render: (_args: EuiDescribedFormGroupProps) => (
    <EuiDescribedFormGroup
      title={<h3>Multiple fields</h3>}
      description="Here are two form rows. The first form row does not have a label."
    >
      <EuiFormRow hasEmptyLabelSpace helpText="This is a help text">
        <EuiSelect
          aria-label="A form element without a visible label"
          hasNoInitialSelection
          onChange={() => {}}
          options={[
            { value: 'option_one', text: 'Option one' },
            { value: 'option_two', text: 'Option two' },
          ]}
        />
      </EuiFormRow>
      <EuiFormRow label="File picker">
        <EuiFilePicker />
      </EuiFormRow>
    </EuiDescribedFormGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  args: { ratio: 'third' },
  argTypes: {
    ratio: { control: 'select', options: ['half', 'third', 'quarter'] },
  },
  render: ({ ratio }: EuiDescribedFormGroupProps) => (
    <EuiDescribedFormGroup
      description="The group, the row and the field all use fullWidth."
      fullWidth
      ratio={ratio}
      title={<h3>Full width</h3>}
    >
      <EuiFormRow fullWidth label="Text field">
        <EuiFieldText fullWidth name="first" />
      </EuiFormRow>
    </EuiDescribedFormGroup>
  ),
  parameters: { vrt: { skip: true } },
};
