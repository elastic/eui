/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { VRT_SELECTORS } from '../../../.storybook/vrt';
import { EuiButton, EuiButtonEmpty } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiPanel } from '../panel';
import { EuiText } from '../text';
import { EuiBottomBar, EuiBottomBarProps } from './bottom_bar';

const meta: Meta<EuiBottomBarProps> = {
  title: 'Layout/EuiBottomBar',
  component: EuiBottomBar,
  argTypes: {
    top: { control: 'number' },
  },
  args: {
    // Component defaults
    bottom: 0,
    left: 0,
    right: 0,
    paddingSize: 'm',
    position: 'fixed',
    usePortal: true,
    affordForDisplacement: true,
  },
  parameters: {
    vrt: {
      // Bottom bar content is rendered in a portal
      selector: VRT_SELECTORS.portal,
    },
  },
};

export default meta;
type Story = StoryObj<EuiBottomBarProps>;

export const Playground: Story = {
  args: {
    children: 'Bottom bar content',
  },
};

export const Documentation: Story = {
  args: { paddingSize: 'm' },
  argTypes: {
    paddingSize: { control: 'select', options: ['none', 's', 'm', 'l'] },
  },
  render: ({ paddingSize }: EuiBottomBarProps) => (
    <EuiBottomBar paddingSize={paddingSize}>
      <EuiFlexGroup justifyContent="flexEnd" gutterSize="s">
        <EuiFlexItem grow={false}>
          <EuiButtonEmpty color="text" size="s" iconType="cross">
            Discard
          </EuiButtonEmpty>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiButton color="primary" fill size="s" iconType="check">
            Save
          </EuiButton>
        </EuiFlexItem>
      </EuiFlexGroup>
    </EuiBottomBar>
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationSticky: Story = {
  render: function Render(_args: EuiBottomBarProps) {
    return (
      <EuiPanel style={{ blockSize: 200, overflow: 'auto' }}>
        <EuiText size="s">
          <p>
            Scroll inside this container to see the bar stick to its bottom.
          </p>
        </EuiText>
        <div style={{ blockSize: 400 }} />
        <EuiBottomBar position="sticky" bottom={10} paddingSize="s">
          <EuiText size="s" textAlign="center">
            <p>Scroll to see!</p>
          </EuiText>
        </EuiBottomBar>
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};
