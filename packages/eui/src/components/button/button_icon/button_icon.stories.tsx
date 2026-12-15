/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EXTENDED_BUTTON_COLORS } from '../../../global_styling';
import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiToolTip } from '../../tool_tip';

import {
  EuiButtonIcon,
  EuiButtonIconProps,
  DISPLAYS,
  SIZES,
} from './button_icon';

const meta: Meta<EuiButtonIconProps> = {
  title: 'Navigation/EuiButtonIcon',
  component: EuiButtonIcon,
  args: {
    // Component defaults
    color: 'primary',
    display: 'empty',
    size: 'xs',
    iconSize: 'm',
    isDisabled: false,
    hasAriaDisabled: false,
    isLoading: false,
    isSelected: false,
  },
};

export default meta;
type Story = StoryObj<EuiButtonIconProps>;

export const Playground: Story = {
  args: {
    iconType: 'faceHappy',
  },
};

/* VRT only */

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  render: () => (
    <EuiFlexGroup direction="row" gutterSize="s" wrap responsive={false}>
      {renderButtons(<EuiButtonIcon iconType="faceHappy" display="base" />)}
      {renderButtons(<EuiButtonIcon iconType="faceHappy" display="fill" />)}
      {renderButtons(<EuiButtonIcon iconType="faceHappy" display="empty" />)}
      {renderButtons(<EuiButtonIcon iconType="faceHappy" isLoading />)}
      {renderButtons(<EuiButtonIcon iconType="faceHappy" isDisabled />)}
    </EuiFlexGroup>
  ),
};

export const KitchenSinkDark: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
};

export const KitchenSinkHighContrast: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

export const KitchenSinkHighContrastDark: Story = {
  ...KitchenSinkDark,
  tags: ['vrt-only'],
  globals: { colorMode: 'dark', highContrastMode: true },
};

const renderButtons = (button: React.JSX.Element) => {
  return (
    <>
      <EuiFlexItem grow={false}>
        <EuiFlexGroup direction="column" gutterSize="s">
          {EXTENDED_BUTTON_COLORS.map((color) =>
            React.cloneElement(button, { key: color, size: 'm', color })
          )}
        </EuiFlexGroup>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiFlexGroup direction="column" gutterSize="s">
          {EXTENDED_BUTTON_COLORS.map((color) =>
            React.cloneElement(button, { key: color, size: 's', color })
          )}
        </EuiFlexGroup>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiFlexGroup direction="column" gutterSize="s">
          {EXTENDED_BUTTON_COLORS.map((color) =>
            React.cloneElement(button, { key: color, size: 'xs', color })
          )}
        </EuiFlexGroup>
      </EuiFlexItem>
    </>
  );
};

export const Basic: Story = {
  args: { color: 'primary', display: 'empty', isLoading: false, size: 's' },
  argTypes: {
    color: {
      control: 'select',
      options: ['text', 'primary', 'success', 'danger'],
    },
    display: { control: 'select', options: DISPLAYS },
    isLoading: { control: 'boolean' },
    size: { control: 'select', options: SIZES },
  },
  render: ({ color, display, isLoading, size }: EuiButtonIconProps) => (
    <EuiButtonIcon
      aria-label="Settings"
      color={color}
      display={display}
      iconType="gear"
      isLoading={isLoading}
      size={size}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithTooltip: Story = {
  render: () => (
    <EuiToolTip content="Delete" disableScreenReaderOutput>
      <EuiButtonIcon aria-label="Delete" color="danger" iconType="trash" />
    </EuiToolTip>
  ),
  parameters: { vrt: { skip: true } },
};

export const Toggle: Story = {
  render: function Render() {
    const [isSelected, setIsSelected] = useState(false);

    return (
      <EuiToolTip content="Favorite" disableScreenReaderOutput>
        <EuiButtonIcon
          aria-label="Favorite"
          display="base"
          iconType="star"
          isSelected={isSelected}
          onClick={() => setIsSelected(!isSelected)}
        />
      </EuiToolTip>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Loading: Story = {
  args: { isLoading: true },
  argTypes: { isLoading: { control: 'boolean' } },
  render: ({ isLoading }: EuiButtonIconProps) => (
    <EuiToolTip content="Refresh" disableScreenReaderOutput>
      <EuiButtonIcon
        aria-label="Refresh"
        display="base"
        iconType="refresh"
        isLoading={isLoading}
      />
    </EuiToolTip>
  ),
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: { isDisabled: true },
  argTypes: { isDisabled: { control: 'boolean' } },
  render: ({ isDisabled }: EuiButtonIconProps) => (
    <EuiToolTip content="Delete" disableScreenReaderOutput>
      <EuiButtonIcon
        aria-label="Delete"
        display="base"
        iconType="trash"
        isDisabled={isDisabled}
      />
    </EuiToolTip>
  ),
  parameters: { vrt: { skip: true } },
};
