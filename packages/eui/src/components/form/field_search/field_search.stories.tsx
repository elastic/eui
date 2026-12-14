/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../../.storybook/utils';
import { EuiFieldSearch, EuiFieldSearchProps } from './field_search';
import { EuiFormAppend, EuiFormPrepend } from '../form_control_layout';
import { EuiFormRow } from '../form_row';
import { EuiSpacer } from '../../spacer';

const meta: Meta<EuiFieldSearchProps> = {
  title: 'Forms/EuiFieldSearch',
  component: EuiFieldSearch,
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
  },
  args: {
    isLoading: false,
    incremental: false,
    compressed: false,
    isClearable: true,
    // set up for easier testing/QA
    fullWidth: false,
    isInvalid: false,
    id: '',
    name: '',
    placeholder: '',
  },
};
// adding onChange for visibility
enableFunctionToggleControls(meta, ['onSearch', 'onChange']);
disableStorybookControls(meta, ['inputRef']);

export default meta;
type Story = StoryObj<EuiFieldSearchProps>;

export const Playground: Story = {
  args: {},
};

export const Documentation: Story = {
  args: {
    compressed: false,
    isClearable: true,
    isInvalid: false,
    isLoading: false,
  },
  argTypes: {
    compressed: { control: 'boolean' },
    isClearable: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
  render: ({
    compressed,
    isClearable,
    isInvalid,
    isLoading,
  }: EuiFieldSearchProps) => (
    <EuiFieldSearch
      aria-label="Use aria labels when no actual label is in use"
      compressed={compressed}
      isClearable={isClearable}
      isInvalid={isInvalid}
      isLoading={isLoading}
      placeholder="Search this"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationSearching: Story = {
  args: { incremental: false },
  argTypes: { incremental: { control: 'boolean' } },
  render: function Render({ incremental }: EuiFieldSearchProps) {
    const [searchValue, setSearchValue] = useState('');

    return (
      <>
        <EuiFormRow label="Search widgets">
          <EuiFieldSearch
            incremental={incremental}
            onSearch={setSearchValue}
            placeholder="Widget 22A"
          />
        </EuiFormRow>
        <EuiSpacer />
        {searchValue && (
          <>
            Searched for: <strong>{searchValue}</strong>
          </>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};
