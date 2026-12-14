/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../../.storybook/utils';
import { EuiRadio, EuiRadioProps } from './radio';

const meta: Meta<EuiRadioProps> = {
  title: 'Forms/EuiRadio',
  component: EuiRadio,
  argTypes: {
    label: { control: 'text' },
  },
  args: {
    checked: false,
    disabled: false,
    // set up for easier testing/QA
    id: '',
    name: '',
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiRadioProps>;

export const Playground: Story = {
  args: {
    id: 'radio',
    label: 'Radio label',
    value: 'radio-1',
  },
};

export const Documentation: Story = {
  args: { disabled: false },
  argTypes: {
    disabled: { control: 'boolean' },
  },
  render: function Render({ disabled }: EuiRadioProps) {
    const [selected, setSelected] = useState('small');

    return (
      <>
        <EuiRadio
          checked={selected === 'small'}
          disabled={disabled}
          id="documentation-radio-small"
          label="Small"
          name="size"
          onChange={() => setSelected('small')}
        />
        <EuiRadio
          checked={selected === 'large'}
          disabled={disabled}
          id="documentation-radio-large"
          label="Large"
          name="size"
          onChange={() => setSelected('large')}
        />
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};
