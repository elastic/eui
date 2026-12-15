/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, waitFor, within, expect } from 'storybook/test';

import {
  enableFunctionToggleControls,
  moveStorybookControlsToCategory,
} from '../../../.storybook/utils';
import { VRT_SELECTORS, playDecorator } from '../../../.storybook/vrt';
import { EuiFlexGroup } from '../flex';
import { EuiIconTip, EuiIconTipProps } from './icon_tip';
import { EuiText } from '../text';
import { POSITIONS } from './tool_tip';

const meta: Meta<EuiIconTipProps> = {
  title: 'Display/EuiIconTip',
  component: EuiIconTip,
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
    type: 'question',
    position: 'top',
    display: 'inlineBlock',
    // set up for easier testing/QA
    anchorClassName: '',
    repositionOnScroll: false,
    title: '',
  },
};
enableFunctionToggleControls(meta, ['onMouseOut']);
moveStorybookControlsToCategory(
  meta,
  [
    'anchorClassName',
    'anchorProps',
    'content',
    'children',
    'display',
    'onMouseOut',
    'repositionOnScroll',
    'title',
  ],
  'EuiToolTip props'
);

export default meta;
type Story = StoryObj<EuiIconTipProps>;

export const Playground: Story = {
  args: {
    content: 'tooltip content',
  },
  play: playDecorator(async ({ canvasElement, bodyElement }) => {
    const icon = canvasElement.querySelector('svg');
    if (icon) {
      await userEvent.hover(icon);
      await waitFor(() =>
        expect(within(bodyElement).getByRole('tooltip')).toBeVisible()
      );
    }
  }),
};

export const Basic: Story = {
  args: {
    content: 'Source maps map minified code to the original source',
    position: 'right',
    size: 'm',
  },
  argTypes: {
    content: { control: 'text' },
    position: { control: 'select', options: POSITIONS },
    size: { control: 'select', options: ['s', 'm', 'l', 'xl'] },
  },
  render: ({ content, position, size }: EuiIconTipProps) => (
    <EuiIconTip
      aria-label="Source maps help"
      content={content}
      position={position}
      size={size}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Alignment: Story = {
  render: function Render() {
    return (
      <EuiText>
        <p>
          Icon tip with the default alignment{' '}
          <EuiIconTip aria-label="Default help" content="Default" size="l" />
        </p>
        <p>
          Icon tip aligned to the top{' '}
          <EuiIconTip
            aria-label="Aligned help"
            content="Aligned"
            iconProps={{ className: 'eui-alignTop' }}
            size="l"
          />
        </p>
      </EuiText>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithCustomIcon: Story = {
  render: (_args: EuiIconTipProps) => (
    <EuiIconTip
      aria-label="Warning"
      color="warning"
      content="This setting cannot be changed after creation"
      size="l"
      type="warning"
    />
  ),
  parameters: { vrt: { skip: true } },
};
