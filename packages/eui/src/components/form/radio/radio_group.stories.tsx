/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../../.storybook/utils';
import { EuiRadioGroup, EuiRadioGroupProps } from './radio_group';

const meta: Meta<EuiRadioGroupProps> = {
  title: 'Forms/EuiRadioGroup',
  component: EuiRadioGroup,
  args: {
    compressed: false,
    disabled: false,
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiRadioGroupProps>;

export const Playground: Story = {
  args: {
    options: [
      { id: 'radio-1', label: 'Radio 1', value: 'radio-1' },
      { id: 'radio-2', label: 'Radio 2', value: 'radio-2' },
      { id: 'radio-3', label: 'Radio 3', value: 'radio-3', disabled: true },
    ],
    idSelected: 'radio-2',
    name: 'radio-group',
    // set up for easier testing/QA
    legend: {
      children: 'Group label',
      compressed: false,
      display: 'visible',
    },
  },
  render: (args: EuiRadioGroupProps) => <StatefulRadioGroup {...args} />,
};

const StatefulRadioGroup = ({
  idSelected,
  onChange,
  ...rest
}: EuiRadioGroupProps) => {
  const [_idSelected, setIdSelected] = useState(idSelected);

  useEffect(() => {
    setIdSelected(idSelected);
  }, [idSelected]);

  const handleOnChange: EuiRadioGroupProps['onChange'] = (id, value) => {
    setIdSelected(id);
    onChange?.(id, value);
  };

  return (
    <EuiRadioGroup
      idSelected={_idSelected}
      onChange={handleOnChange}
      {...rest}
    />
  );
};

export const HighContrast: Story = {
  ...Playground,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

export const Basic: Story = {
  args: { compressed: false, disabled: false },
  argTypes: {
    compressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  render: function Render({ compressed, disabled }: EuiRadioGroupProps) {
    const [idSelected, setIdSelected] = useState('logs');

    return (
      <EuiRadioGroup
        compressed={compressed}
        disabled={disabled}
        idSelected={idSelected}
        legend={{ children: 'Data to ship' }}
        name="data-type"
        onChange={(id) => setIdSelected(id)}
        options={[
          { id: 'logs', label: 'Logs' },
          { id: 'metrics', label: 'Metrics' },
          { id: 'traces', label: 'Traces' },
        ]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithDisabledOption: Story = {
  render: function Render(_args: EuiRadioGroupProps) {
    const [idSelected, setIdSelected] = useState('logs');

    return (
      <EuiRadioGroup
        idSelected={idSelected}
        legend={{ children: 'Data to ship' }}
        name="data-type-disabled-option"
        onChange={(id) => setIdSelected(id)}
        options={[
          { id: 'logs', label: 'Logs' },
          { id: 'metrics', label: 'Metrics' },
          { id: 'traces', label: 'Traces', disabled: true },
        ]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
