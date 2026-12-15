/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiBeacon, EuiBeaconProps, COLORS } from './beacon';

const meta: Meta<EuiBeaconProps> = {
  title: 'Utilities/EuiBeacon',
  component: EuiBeacon,
  args: {
    // Component defaults
    color: 'success',
    size: 12,
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    size: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<EuiBeaconProps>;

export const Playground: Story = {};
