/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { EuiCode } from '../code';
import { EuiFlexGroup } from '../flex';
import { EuiPanel } from '../panel';
import { EuiSpacer } from '../spacer';

import { enableFunctionToggleControls } from '../../../.storybook/utils';
import { EuiBadge, EuiBadgeProps, COLORS } from './badge';
import { EuiBadgeGroup } from './badge_group';

const meta: Meta<EuiBadgeProps> = {
  title: 'Display/EuiBadge/EuiBadge',
  component: EuiBadge,
  argTypes: {
    iconType: { control: 'text' },
    href: { control: 'text' },
    fill: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
  },
  args: {
    // Component defaults
    iconSide: 'left',
    isDisabled: false,
    color: 'default',
  },
};

enableFunctionToggleControls(meta, ['onClick', 'iconOnClick'], false);

export default meta;
type Story = StoryObj<EuiBadgeProps>;

export const Playground: Story = {
  args: {
    children: 'Badge text',
  },
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
    },
    fill: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
  },
};

export const CustomColors: Story = {
  parameters: {
    controls: {
      include: ['color', 'children', 'isDisabled'],
    },
  },
  args: {
    children: 'Badge text',
    color: '#0000FF',
  },
};

const KitchenSinkVariantRow = (
  props: Pick<EuiBadgeProps, 'color' | 'fill'>
) => (
  <EuiBadgeGroup>
    <EuiBadge {...props}>Badge</EuiBadge>
    <EuiBadge {...props} iconType="check">
      Badge
    </EuiBadge>
    <EuiBadge
      {...props}
      onClick={action('onClick')}
      onClickAriaLabel="Interactive badge"
    >
      Badge with onClick
    </EuiBadge>
    <EuiBadge
      {...props}
      iconType="cross"
      iconSide="right"
      iconOnClick={action('iconOnClick')}
      iconOnClickAriaLabel="A dummy action icon"
    >
      Badge with iconOnClick
    </EuiBadge>
    <EuiBadge {...props} href="#">
      Badge with href
    </EuiBadge>
    <EuiBadge {...props} iconType="check" children={undefined} />
  </EuiBadgeGroup>
);

export const KitchenSink: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render() {
    return (
      <EuiFlexGroup gutterSize="m" direction="column">
        <EuiCode transparentBackground>fill = true</EuiCode>
        {COLORS.map((color, index) => (
          <KitchenSinkVariantRow fill color={color} key={index} />
        ))}
        <EuiSpacer size="l" />
        <EuiCode transparentBackground>fill = false</EuiCode>
        {COLORS.map((color, index) => (
          <KitchenSinkVariantRow color={color} key={index} />
        ))}
        <EuiSpacer size="l" />
        <EuiCode transparentBackground>custom colors</EuiCode>
        <KitchenSinkVariantRow color="#3333FF" />
        <KitchenSinkVariantRow color="#AAAAFF" />
        <KitchenSinkVariantRow color="#FFAAAA" />
        <KitchenSinkVariantRow color="#AAFFAA" />
        <KitchenSinkVariantRow color="#666666" />
        <KitchenSinkVariantRow color="#777777" />
      </EuiFlexGroup>
    );
  },
};

export const DarkMode: Story = {
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
  ...KitchenSink,
};

export const HighContrastMode: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  ...KitchenSink,
};

export const BothClickHandlers: Story = {
  render: (_args: EuiBadgeProps) => (
    <EuiBadge
      iconOnClick={action('iconOnClick')}
      iconOnClickAriaLabel="Remove production"
      iconSide="right"
      iconType="cross"
      onClick={action('onClick')}
      onClickAriaLabel="Open production"
    >
      Production
    </EuiBadge>
  ),
  parameters: { vrt: { skip: true } },
};

export const Colors: Story = {
  render: (_args: EuiBadgeProps) => (
    <EuiBadgeGroup>
      <EuiBadge color="primary">Primary</EuiBadge>
      <EuiBadge color="success">Success</EuiBadge>
      <EuiBadge color="warning">Warning</EuiBadge>
      <EuiBadge color="danger">Danger</EuiBadge>
      <EuiBadge color="primary" fill>
        Primary filled
      </EuiBadge>
      <EuiBadge color="success" fill>
        Success filled
      </EuiBadge>
      <EuiBadge color="warning" fill>
        Warning filled
      </EuiBadge>
      <EuiBadge color="danger" fill>
        Danger filled
      </EuiBadge>
    </EuiBadgeGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: { children: 'Disabled', color: 'primary', isDisabled: true },
  parameters: { vrt: { skip: true } },
};

export const WithIcon: Story = {
  args: { children: 'Verified', iconType: 'check', iconSide: 'left' },
  parameters: { vrt: { skip: true } },
};

export const WithHref: Story = {
  args: {
    children: 'Documentation',
    href: 'https://eui.elastic.co',
    target: '_blank',
  },
  parameters: { vrt: { skip: true } },
};

export const Truncation: Story = {
  render: (_args: EuiBadgeProps) => (
    <EuiPanel hasShadow={false} paddingSize="s" style={{ width: 160 }}>
      <EuiBadge>A badge with a very long text</EuiBadge>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const HealthStatus: Story = {
  render: (_args: EuiBadgeProps) => (
    <EuiBadgeGroup>
      <EuiBadge color="success">Healthy</EuiBadge>
      <EuiBadge color="warning">Warning</EuiBadge>
      <EuiBadge color="danger">Critical</EuiBadge>
      <EuiBadge color="default">Unknown</EuiBadge>
    </EuiBadgeGroup>
  ),
  parameters: { vrt: { skip: true } },
};
