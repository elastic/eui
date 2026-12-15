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

export const ShortLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      name="short-labels"
      onChange={() => {}}
      options={[
        { id: 'canceled', label: 'Canceled' },
        { id: 'in-progress', label: 'In progress' },
        { id: 'on-hold', label: 'On hold' },
        { id: 'resolved', label: 'Resolved' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const RepeatedWordLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      name="repeated-word-labels"
      onChange={() => {}}
      options={[
        { id: 'case-is-canceled', label: 'Case is canceled' },
        { id: 'case-is-in-progress', label: 'Case is in progress' },
        { id: 'case-is-on-hold', label: 'Case is on hold' },
        { id: 'case-is-resolved', label: 'Case is resolved' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const PositiveLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      idSelected="use-logs"
      name="positive-labels"
      onChange={() => {}}
      options={[
        { id: 'use-logs', label: 'Use logs' },
        { id: 'use-metrics', label: 'Use metrics' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const NegativeLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      idSelected="do-not-include-logs"
      name="negative-labels"
      onChange={() => {}}
      options={[
        { id: 'do-not-include-logs', label: 'Do not include logs' },
        { id: 'do-not-include-metrics', label: 'Do not include metrics' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const SentenceCaseLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      idSelected="read-access"
      name="sentence-case-labels"
      onChange={() => {}}
      options={[
        { id: 'read-access', label: 'Read access' },
        { id: 'write-access', label: 'Write access' },
        { id: 'create-access', label: 'Create access' },
        { id: 'delete-access', label: 'Delete access' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const TitleCaseLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      idSelected="read-access"
      name="title-case-labels"
      onChange={() => {}}
      options={[
        { id: 'read-access', label: 'Read Access' },
        { id: 'write-access', label: 'Write Access' },
        { id: 'create-access', label: 'Create Access' },
        { id: 'delete-access', label: 'Delete Access' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const FragmentLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      legend={{ children: 'Data to ship' }}
      idSelected="logs"
      name="fragment-labels"
      onChange={() => {}}
      options={[
        { id: 'logs', label: 'Logs' },
        { id: 'metrics', label: 'Metrics' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const MixedStructureLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      legend={{ children: 'Data to ship' }}
      idSelected="use-logs"
      name="mixed-structure-labels"
      onChange={() => {}}
      options={[
        { id: 'use-logs', label: 'Use logs' },
        { id: 'metrics', label: 'Metrics' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const NumberLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      legend={{ children: 'Availability zones' }}
      name="number-labels"
      onChange={() => {}}
      options={[
        { id: '1-zone', label: '1 zone' },
        { id: '2-zones', label: '2 zones' },
        { id: '3-zones', label: '3 zones' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const EndingPunctuationLabels: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      legend={{ children: 'Availability zones' }}
      name="ending-punctuation-labels"
      onChange={() => {}}
      options={[
        { id: '1-zone', label: '1 zone' },
        { id: '2-zones', label: '2 zones.' },
        { id: '3-zones', label: '3 zones' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const NounLegend: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      legend={{ children: 'Data to ship' }}
      idSelected="logs"
      name="noun-legend"
      onChange={() => {}}
      options={[
        { id: 'logs', label: 'Logs' },
        { id: 'metrics', label: 'Metrics' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const InstructionLegend: Story = {
  render: (_args: EuiRadioGroupProps) => (
    <EuiRadioGroup
      legend={{ children: 'Select the data to ship' }}
      idSelected="logs"
      name="instruction-legend"
      onChange={() => {}}
      options={[
        { id: 'logs', label: 'Logs' },
        { id: 'metrics', label: 'Metrics' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};
