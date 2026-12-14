/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../.storybook/utils';
import { VRT_SELECTORS } from '../../../.storybook/vrt';
import { EuiButton, EuiButtonIcon } from '../button';
import { EuiFlexGroup } from '../flex';
import { useEuiTheme } from '../../services';

import {
  EuiToolTip,
  EuiToolTipProps,
  DEFAULT_TOOLTIP_OFFSET,
  POSITIONS,
} from './tool_tip';

const meta: Meta<EuiToolTipProps> = {
  title: 'Display/EuiToolTip',
  component: EuiToolTip,
  parameters: {
    layout: 'fullscreen',
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  decorators: [
    (Story, { args }) => (
      <EuiFlexGroup
        alignItems="center"
        justifyContent="center"
        css={{
          blockSize: '100vh',
        }}
      >
        <Story {...args} />
      </EuiFlexGroup>
    ),
  ],
  args: {
    position: 'top',
    display: 'inlineBlock',
    // set up for easier testing/QA
    anchorClassName: '',
    repositionOnScroll: false,
    title: '',
    disableScreenReaderOutput: false,
    offset: DEFAULT_TOOLTIP_OFFSET,
  },
};
enableFunctionToggleControls(meta, ['onMouseOut']);

export default meta;
type Story = StoryObj<EuiToolTipProps>;

export const Playground: Story = {
  args: {
    // `autoFocus` opens the tooltip immediately on load without needing an interaction
    children: <EuiButton autoFocus>Tooltip trigger</EuiButton>,
    content: 'tooltip content',
  },
};

export const Documentation: Story = {
  args: {
    content: 'Tooltip text',
    position: 'top',
  },
  argTypes: {
    content: { control: 'text' },
    position: { control: 'select', options: POSITIONS },
  },
  render: ({ content, position }: EuiToolTipProps) => (
    <EuiToolTip content={content} position={position} title="Optional title">
      <EuiButton>Hover me</EuiButton>
    </EuiToolTip>
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationDisabled: Story = {
  render: function Render() {
    return (
      <EuiToolTip content="Fill in all required fields to save">
        <EuiButton hasAriaDisabled isDisabled>
          Save
        </EuiButton>
      </EuiToolTip>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  render: () => (
    <EuiFlexGroup alignItems="center" gutterSize="m">
      <EuiToolTip content="Insufficient permissions">
        <EuiButton isDisabled hasAriaDisabled>
          Tooltip trigger
        </EuiButton>
      </EuiToolTip>
      <EuiToolTip content="Insufficient permissions">
        <EuiButtonIcon
          iconType="lock"
          aria-label="Locked"
          isDisabled
          hasAriaDisabled
        />
      </EuiToolTip>
    </EuiFlexGroup>
  ),
  parameters: {
    vrt: {
      // Skipped: interaction-only check of mouse-out dismissal on aria-disabled triggers
      skip: true,
    },
  },
};

const TooltipGroupStory = () => {
  const { euiTheme } = useEuiTheme();

  return (
    <EuiFlexGroup
      gutterSize="s"
      css={{
        alignSelf: 'flex-start',
        padding: euiTheme.size.m,
        inlineSize: '100%',
      }}
    >
      {['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo'].map((label) => (
        <EuiToolTip key={label} content={`Tooltip for ${label}`}>
          <EuiButton>{label}</EuiButton>
        </EuiToolTip>
      ))}
    </EuiFlexGroup>
  );
};

export const TooltipGroup: Story = {
  render: () => <TooltipGroupStory />,
};

/**
 * VRT only stories
 */

export const DarkMode: Story = {
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
  ...Playground,
  args: {
    ...Playground.args,
    position: 'bottom',
  },
};

export const HighContrastMode: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true, colorMode: 'dark' },
  ...Playground,
  args: {
    ...Playground.args,
    position: 'left',
  },
};
