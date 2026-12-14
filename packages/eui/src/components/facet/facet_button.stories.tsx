/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  disableStorybookControls,
  moveStorybookControlsToCategory,
} from '../../../.storybook/utils';
import { EuiIcon } from '../icon';
import { EuiFacetButton, EuiFacetButtonProps } from './facet_button';

const meta: Meta<EuiFacetButtonProps> = {
  title: 'Navigation/EuiFacetButton',
  component: EuiFacetButton,
  argTypes: {
    // TODO: icon
    // TODO: minWidth has multiple types
  },
  args: {
    // Component defaults
    element: 'button',
    type: 'button',
    size: 's',
    iconSide: 'left',
    iconSize: 'm',
    fullWidth: false,
    isDisabled: false,
    isLoading: false,
    isSelected: false,
  },
};
moveStorybookControlsToCategory(
  meta,
  [
    'contentProps',
    'element',
    'fullWidth',
    'iconSide',
    'iconSize',
    'iconType',
    'minWidth',
    'size',
    'style',
    'textProps',
    'type',
  ],
  'EuiButtonEmpty props'
);
disableStorybookControls(meta, ['buttonRef']);

export default meta;
type Story = StoryObj<EuiFacetButtonProps>;

export const Playground: Story = {
  args: {
    children: 'Facet button',
    quantity: 0,
  },
};

export const Documentation: Story = {
  args: { isDisabled: false, isLoading: false, isSelected: false },
  argTypes: {
    isDisabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    isSelected: { control: 'boolean' },
  },
  render: ({ isDisabled, isLoading, isSelected }: EuiFacetButtonProps) => (
    <EuiFacetButton
      icon={<EuiIcon type="dot" color="success" aria-hidden={true} />}
      isDisabled={isDisabled}
      isLoading={isLoading}
      isSelected={isSelected}
      quantity={6}
    >
      Label or color indicator
    </EuiFacetButton>
  ),
  parameters: { vrt: { skip: true } },
};
