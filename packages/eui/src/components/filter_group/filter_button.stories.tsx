/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { BUTTON_COLORS } from '../../global_styling/mixins/_button';

import { EuiFilterGroup } from './filter_group';
import { EuiFilterButton, EuiFilterButtonProps } from './filter_button';
import { useGeneratedHtmlId } from '../../services';
import { EuiPopover, EuiPopoverTitle } from '../popover';
import { EuiSelectable, EuiSelectableOption } from '../selectable';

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

export const Basic: Story = {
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

export const LongList: Story = {
  render: function Render(_args: EuiFilterButtonProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [options, setOptions] = useState<EuiSelectableOption[]>([
      { label: 'Johann Sebastian Bach', checked: 'on' },
      { label: 'Wolfgang Amadeus Mozart', checked: 'on' },
      { label: 'Antonín Dvořák', checked: 'off' },
      { label: 'Felix Mendelssohn-Bartholdy' },
      { label: 'Franz Liszt' },
      { label: 'Frédéric Chopin' },
      { label: 'Gustav Mahler' },
      { label: 'Ludwig van Beethoven' },
    ]);
    const popoverId = useGeneratedHtmlId({ prefix: 'filterButtonPopover' });
    const numActiveFilters = options.filter(
      (option) => option.checked === 'on'
    ).length;

    return (
      <EuiFilterGroup>
        <EuiPopover
          id={popoverId}
          button={
            <EuiFilterButton
              iconType="chevronSingleDown"
              badgeColor="success"
              isSelected={isPopoverOpen}
              numFilters={
                options.filter((option) => option.checked !== 'off').length
              }
              hasActiveFilters={numActiveFilters > 0}
              numActiveFilters={numActiveFilters}
              onClick={() => setIsPopoverOpen(!isPopoverOpen)}
            >
              Composers
            </EuiFilterButton>
          }
          isOpen={isPopoverOpen}
          closePopover={() => setIsPopoverOpen(false)}
          panelPaddingSize="none"
          aria-label="Composers filter"
        >
          <EuiSelectable
            allowExclusions
            searchable
            options={options}
            onChange={(newOptions) => setOptions(newOptions)}
            aria-label="Composers"
          >
            {(list, search) => (
              <div style={{ width: 300 }}>
                <EuiPopoverTitle paddingSize="s">{search}</EuiPopoverTitle>
                {list}
              </div>
            )}
          </EuiSelectable>
        </EuiPopover>
      </EuiFilterGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FilterCounts: Story = {
  args: { hasActiveFilters: true, numActiveFilters: 3, numFilters: 12 },
  argTypes: {
    hasActiveFilters: { control: 'boolean' },
    numActiveFilters: { control: 'number' },
    numFilters: { control: 'number' },
  },
  render: ({
    hasActiveFilters,
    numActiveFilters,
    numFilters,
  }: EuiFilterButtonProps) => (
    <EuiFilterGroup>
      <EuiFilterButton
        hasActiveFilters={hasActiveFilters}
        iconType="chevronSingleDown"
        numActiveFilters={numActiveFilters}
        numFilters={numFilters}
      >
        Status
      </EuiFilterButton>
    </EuiFilterGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Grouped: Story = {
  render: function Render(_args: EuiFilterButtonProps) {
    return (
      <EuiFilterGroup>
        <EuiFilterButton isToggle isSelected withNext>
          Open
        </EuiFilterButton>
        <EuiFilterButton isToggle>Closed</EuiFilterButton>
        <EuiFilterButton isToggle>Archived</EuiFilterButton>
      </EuiFilterGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const NotGrowing: Story = {
  args: { grow: false },
  argTypes: {
    grow: { control: 'boolean' },
  },
  render: ({ grow }: EuiFilterButtonProps) => (
    <EuiFilterGroup fullWidth>
      <EuiFilterButton grow={grow} isToggle>
        Open
      </EuiFilterButton>
      <EuiFilterButton isToggle>Closed</EuiFilterButton>
    </EuiFilterGroup>
  ),
  parameters: { vrt: { skip: true } },
};
