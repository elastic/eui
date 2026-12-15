/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { fireEvent, waitFor } from 'storybook/test';
import { within } from '../../../../.storybook/test';
import { VRT_SELECTORS } from '../../../../.storybook/vrt';
import { enableFunctionToggleControls } from '../../../../.storybook/utils';

import { REFRESH_UNIT_OPTIONS, OnRefreshChangeProps } from '../types';
import { EuiAutoRefresh, EuiAutoRefreshProps } from './auto_refresh';
import React, { useState } from 'react';

const meta: Meta<EuiAutoRefreshProps> = {
  title: 'Forms/EuiAutoRefresh/EuiAutoRefresh',
  component: EuiAutoRefresh,
  parameters: {
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  argTypes: {
    intervalUnits: {
      control: 'radio',
      options: [undefined, ...REFRESH_UNIT_OPTIONS],
    },
    isDisabled: { control: 'boolean' },
  },
  args: {
    isPaused: true,
    refreshInterval: 1000,
    minInterval: 0,
    readOnly: true,
    isDisabled: false,
  },
};
enableFunctionToggleControls(meta, ['onRefreshChange']);

export default meta;
type Story = StoryObj<EuiAutoRefreshProps>;

export const Playground: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('show popover on click', async () => {
      await waitFor(async () => {
        await fireEvent.click(canvas.getByLabelText('Auto refresh'));
      });
      await canvas.waitForEuiPopoverVisible();
    });
  },
};

export const Basic: Story = {
  render: (_args: EuiAutoRefreshProps) => <StatefulAutoRefresh />,
  parameters: {
    codeSnippet: {
      snippet: `const [isPaused, setIsPaused] = useState(true);
const [refreshInterval, setRefreshInterval] = useState(1000);

<EuiAutoRefresh
  isPaused={isPaused}
  refreshInterval={refreshInterval}
  onRefreshChange={(props) => {
    setIsPaused(props.isPaused);
    setRefreshInterval(props.refreshInterval);
  }}
/>`,
    },
    vrt: { skip: true },
  },
};

export const WithIntervalUnits: Story = {
  args: { intervalUnits: 's' },
  render: function Render({ intervalUnits }: EuiAutoRefreshProps) {
    const [isPaused, setIsPaused] = useState(false);
    const [refreshInterval, setRefreshInterval] = useState(90000);

    return (
      <EuiAutoRefresh
        intervalUnits={intervalUnits}
        isPaused={isPaused}
        minInterval={10000}
        onRefreshChange={(props: OnRefreshChangeProps) => {
          setIsPaused(props.isPaused);
          setRefreshInterval(props.refreshInterval);
        }}
        refreshInterval={refreshInterval}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: { isDisabled: true },
  render: function Render({ isDisabled }: EuiAutoRefreshProps) {
    const [isPaused, setIsPaused] = useState(true);
    const [refreshInterval, setRefreshInterval] = useState(1000);

    return (
      <EuiAutoRefresh
        isDisabled={isDisabled}
        isPaused={isPaused}
        onRefreshChange={(props: OnRefreshChangeProps) => {
          setIsPaused(props.isPaused);
          setRefreshInterval(props.refreshInterval);
        }}
        refreshInterval={refreshInterval}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

const StatefulAutoRefresh = () => {
  const [isPaused, setIsPaused] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(1000);

  const onRefreshChange = (props: OnRefreshChangeProps) => {
    setIsPaused(props.isPaused);
    setRefreshInterval(props.refreshInterval);
  };

  return (
    <EuiAutoRefresh
      isPaused={isPaused}
      refreshInterval={refreshInterval}
      onRefreshChange={onRefreshChange}
    />
  );
};
