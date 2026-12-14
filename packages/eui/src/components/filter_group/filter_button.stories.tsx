/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { BUTTON_COLORS } from '../../global_styling/mixins/_button';

import { EuiFilterGroup } from './filter_group';
import { EuiFilterButton, EuiFilterButtonProps } from './filter_button';

const meta: Meta<EuiFilterButtonProps> = {
  title: 'Forms/EuiFilterButton',
  component: EuiFilterButton as any,
  argTypes: {
    color: { control: 'select', options: BUTTON_COLORS },
    numActiveFilters: { control: 'text' },
  },
  args: {
    // Component defaults
    iconSide: 'right',
    color: 'text',
    badgeColor: 'primary',
    grow: true,
    isToggle: false,
    isSelected: false,
    isDisabled: false,
    hasAriaDisabled: false,
    withNext: false,
    hasActiveFilters: false,
  },
};

export default meta;
type Story = StoryObj<EuiFilterButtonProps>;

export const Playground: Story = {
  render: ({ ...args }) => (
    <EuiFilterGroup>
      <EuiFilterButton {...args}>Filter</EuiFilterButton>
    </EuiFilterGroup>
  ),
  args: {
    hasActiveFilters: true,
    numFilters: 5,
    iconType: 'chevronSingleDown',
  },
};

export const Documentation: Story = {
  args: { hasActiveFilters: true, isSelected: false, isToggle: false },
  argTypes: {
    hasActiveFilters: { control: 'boolean' },
    isSelected: { control: 'boolean' },
    isToggle: { control: 'boolean' },
  },
  render: ({
    hasActiveFilters,
    isSelected,
    isToggle,
  }: EuiFilterButtonProps) => (
    <EuiFilterGroup>
      <EuiFilterButton
        hasActiveFilters={hasActiveFilters}
        iconType="chevronSingleDown"
        isSelected={isSelected}
        isToggle={isToggle}
        numActiveFilters={3}
        numFilters={12}
      >
        Status
      </EuiFilterButton>
    </EuiFilterGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const MultipleButtons: Story = {
  render: ({ ...args }) => (
    <EuiFilterGroup>
      <EuiFilterButton {...args}>Filter one</EuiFilterButton>
      <EuiFilterButton {...args}>Filter two</EuiFilterButton>
      <EuiFilterButton {...args}>Filter three</EuiFilterButton>
    </EuiFilterGroup>
  ),
  args: {
    numFilters: 5,
    iconType: 'chevronSingleDown',
  },
};

export const FullWidthAndGrow: Story = {
  render: ({ ...args }) => (
    <EuiFilterGroup fullWidth>
      <EuiFilterButton {...args} grow={false} isToggle>
        Filter
      </EuiFilterButton>
      <EuiFilterButton {...args} withNext grow={false} isToggle>
        On
      </EuiFilterButton>
      <EuiFilterButton {...args} grow={false} isToggle>
        Off
      </EuiFilterButton>
      <EuiFilterButton {...args} grow={false} isToggle>
        Off
      </EuiFilterButton>
      <EuiFilterButton
        {...args}
        iconType="chevronSingleDown"
        numFilters={12}
        hasActiveFilters={true}
        numActiveFilters={2}
      >
        Selected filter
      </EuiFilterButton>
      <EuiFilterButton {...args} numFilters={12} isToggle>
        Filter with a very long name
      </EuiFilterButton>
    </EuiFilterGroup>
  ),
};

export const MixedButtons: Story = {
  tags: ['vrt-only'],
  render: ({ ...args }) => (
    <EuiFilterGroup>
      <EuiFilterButton {...args}>Filter one</EuiFilterButton>
      <EuiFilterButton {...args}>Filter two</EuiFilterButton>
      <EuiFilterButton {...args}>Filter three</EuiFilterButton>
      <EuiFilterButton iconType="menu" iconSide="right" />
    </EuiFilterGroup>
  ),
  args: {
    numFilters: 5,
    iconType: 'chevronSingleDown',
  },
};

export const HighContrast: Story = {
  ...FullWidthAndGrow,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};
