/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { disableStorybookControls } from '../../../../.storybook/utils';
import { EXTENDED_BUTTON_COLORS } from '../../../global_styling';
import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiButtonEmpty, EuiButtonEmptyProps } from './button_empty';
import { EuiPanel } from '../../panel';
import { EuiTitle } from '../../title';
import { EuiHorizontalRule } from '../../horizontal_rule';
import { EuiButton } from '../button';

const meta: Meta<EuiButtonEmptyProps> = {
  title: 'Navigation/EuiButtonEmpty',
  component: EuiButtonEmpty,
  argTypes: {
    flush: {
      options: [undefined, 'left', 'right', 'both'],
    },
    iconType: { control: 'text' },
    target: { control: 'text' },
    color: {
      control: 'select',
      options: ['text', 'primary', 'success', 'danger'],
    },
    isLoading: { control: 'boolean' },
    size: { control: 'select', options: ['xs', 's', 'm'] },
  },
  args: {
    // Component defaults
    type: 'button',
    color: 'primary',
    size: 'm',
    iconSize: 'm',
    iconSide: 'left',
    isDisabled: false,
    hasAriaDisabled: false,
    isLoading: false,
    isSelected: false,
  },
};

export default meta;
type Story = StoryObj<EuiButtonEmptyProps>;

export const Playground: Story = {
  args: {
    children: 'Tertiary action',
  },
};
disableStorybookControls(Playground, ['buttonRef']);

/* VRT only */

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  render: () => (
    <EuiFlexGroup direction="row" gutterSize="s" wrap responsive={false}>
      {renderButtons(<EuiButtonEmpty>Button</EuiButtonEmpty>)}
      {renderButtons(
        <EuiButtonEmpty iconType="faceHappy">Button</EuiButtonEmpty>
      )}
      {renderButtons(
        <EuiButtonEmpty iconType="faceHappy" iconSide="right">
          Button
        </EuiButtonEmpty>
      )}
      {renderButtons(<EuiButtonEmpty isLoading>Button</EuiButtonEmpty>)}
      {renderButtons(<EuiButtonEmpty isDisabled>Button</EuiButtonEmpty>)}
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
    </>
  );
};

export const Flush: Story = {
  render: () => (
    <EuiFlexGroup gutterSize="s" responsive={false}>
      <EuiFlexItem css={{ width: 240 }} grow={false}>
        <EuiPanel color="plain" hasBorder>
          <EuiTitle size="xs">
            <h4>Title of panel</h4>
          </EuiTitle>
          <EuiHorizontalRule />
          <EuiButtonEmpty flush="left">Flush left</EuiButtonEmpty>
        </EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem css={{ width: 240 }} grow={false}>
        <EuiPanel css={{ textAlign: 'right' }} color="plain" hasBorder>
          <EuiButton size="s">Button</EuiButton>
          <EuiHorizontalRule />
          <EuiButtonEmpty flush="right">Flush right</EuiButtonEmpty>
        </EuiPanel>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Sizes: Story = {
  args: {
    size: 'xs',
    children: 'Tertiary action',
  },
  parameters: { vrt: { skip: true } },
};

export const Loading: Story = {
  args: {
    isLoading: true,
    iconType: 'download',
    children: 'Downloading',
  },
  argTypes: {
    isLoading: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    children: 'Tertiary action',
  },
  argTypes: {
    isDisabled: { control: 'boolean' },
    hasAriaDisabled: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};

export const Selected: Story = {
  args: {
    isSelected: true,
    children: 'Filters',
  },
  argTypes: {
    isSelected: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};
