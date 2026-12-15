/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../../.storybook/utils';
import { EuiCheckboxGroup, EuiCheckboxGroupProps } from './checkbox_group';
import React, { useState } from 'react';

const meta: Meta<EuiCheckboxGroupProps> = {
  title: 'Forms/EuiCheckboxGroup',
  component: EuiCheckboxGroup,
  args: {
    disabled: false,
    compressed: false,
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiCheckboxGroupProps>;

export const Playground: Story = {
  args: {
    options: [
      { id: 'checkbox-1', label: 'Checkbox 1' },
      { id: 'checkbox-2', label: 'Checkbox 2' },
      { id: 'checkbox-3', label: 'Checkbox 3', disabled: true },
      { id: 'checkbox-4', label: 'Checkbox 4', disabled: true },
    ],
    idToSelectedMap: {
      'checkbox-2': true,
      'checkbox-4': true,
    },
    // set up for easier testing/QA
    legend: {
      children: 'Group label',
      compressed: false,
      display: 'visible',
    },
  },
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
  render: function Render({ compressed, disabled }: EuiCheckboxGroupProps) {
    const [idToSelectedMap, setIdToSelectedMap] = useState<
      Record<string, boolean>
    >({ logs: true });

    return (
      <EuiCheckboxGroup
        compressed={compressed}
        disabled={disabled}
        idToSelectedMap={idToSelectedMap}
        legend={{ children: 'Data to ship' }}
        onChange={(id) =>
          setIdToSelectedMap({ ...idToSelectedMap, [id]: !idToSelectedMap[id] })
        }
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
  render: function Render(_args: EuiCheckboxGroupProps) {
    const [idToSelectedMap, setIdToSelectedMap] = useState<
      Record<string, boolean>
    >({ logs: true });

    return (
      <EuiCheckboxGroup
        idToSelectedMap={idToSelectedMap}
        legend={{ children: 'Data to ship' }}
        onChange={(id) =>
          setIdToSelectedMap({ ...idToSelectedMap, [id]: !idToSelectedMap[id] })
        }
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      idToSelectedMap={{}}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      idToSelectedMap={{}}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      idToSelectedMap={{ 'use-logs': true }}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      idToSelectedMap={{ 'do-not-include-logs': true }}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      idToSelectedMap={{ 'read-access': true }}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      idToSelectedMap={{ 'read-access': true }}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      legend={{ children: 'Data to ship' }}
      idToSelectedMap={{ logs: true }}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      legend={{ children: 'Data to ship' }}
      idToSelectedMap={{ 'use-logs': true }}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      legend={{ children: 'Availability zones' }}
      idToSelectedMap={{}}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      legend={{ children: 'Availability zones' }}
      idToSelectedMap={{}}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      legend={{ children: 'Data to ship' }}
      idToSelectedMap={{ logs: true }}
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
  render: (_args: EuiCheckboxGroupProps) => (
    <EuiCheckboxGroup
      legend={{ children: 'Select the data to ship' }}
      idToSelectedMap={{ logs: true }}
      onChange={() => {}}
      options={[
        { id: 'logs', label: 'Logs' },
        { id: 'metrics', label: 'Metrics' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};
