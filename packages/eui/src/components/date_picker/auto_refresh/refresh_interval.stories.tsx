/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../../.storybook/utils';
import { REFRESH_UNIT_OPTIONS } from '../types';

import {
  EuiRefreshInterval,
  EuiRefreshIntervalProps,
} from './refresh_interval';
import React, { useState } from 'react';
import { EuiFormRow } from '../../form';

const meta: Meta<EuiRefreshIntervalProps> = {
  title: 'Forms/EuiRefreshInterval',
  component: EuiRefreshInterval,
  argTypes: {
    intervalUnits: {
      control: 'radio',
      options: [undefined, ...REFRESH_UNIT_OPTIONS],
    },
  },
  args: {
    isPaused: true,
    refreshInterval: 1000,
    minInterval: 0,
  },
};
enableFunctionToggleControls(meta, ['onRefreshChange']);

export default meta;
type Story = StoryObj<EuiRefreshIntervalProps>;

export const Playground: Story = {};

export const Basic: Story = {
  render: function Render(_args: EuiRefreshIntervalProps) {
    const [isPaused, setIsPaused] = useState(true);
    const [refreshInterval, setRefreshInterval] = useState(1000);

    return (
      <EuiRefreshInterval
        isPaused={isPaused}
        refreshInterval={refreshInterval}
        onRefreshChange={(props) => {
          setIsPaused(props.isPaused);
          setRefreshInterval(props.refreshInterval);
        }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const InFormRow: Story = {
  render: function Render(_args: EuiRefreshIntervalProps) {
    const [isPaused, setIsPaused] = useState(true);
    const [refreshInterval, setRefreshInterval] = useState(5000);

    return (
      <EuiFormRow label="Refresh every">
        <EuiRefreshInterval
          isPaused={isPaused}
          onRefreshChange={(props) => {
            setIsPaused(props.isPaused);
            setRefreshInterval(props.refreshInterval);
          }}
          refreshInterval={refreshInterval}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FixedUnitAndMinimum: Story = {
  render: function Render(_args: EuiRefreshIntervalProps) {
    const [isPaused, setIsPaused] = useState(false);
    const [refreshInterval, setRefreshInterval] = useState(60000);

    return (
      <EuiRefreshInterval
        intervalUnits="m"
        isPaused={isPaused}
        minInterval={30000}
        onRefreshChange={(props) => {
          setIsPaused(props.isPaused);
          setRefreshInterval(props.refreshInterval);
        }}
        refreshInterval={refreshInterval}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
