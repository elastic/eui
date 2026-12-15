/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFlexGroup, EuiFlexItem } from '../flex';

import { EuiLink, EuiLinkProps, COLORS } from './link';

const meta: Meta<EuiLinkProps> = {
  title: 'Navigation/EuiLink',
  component: EuiLink,
  argTypes: {
    // setting up native HTML attributes to ensure they show up as control
    target: { control: { type: 'text' } },
    rel: { control: { type: 'text' } },
    disabled: { control: { type: 'boolean' } },
  },
  args: {
    color: 'text',
    type: 'button',
  },
};

export default meta;
type Story = StoryObj<EuiLinkProps>;

export const Playground: Story = {
  args: {
    children: 'Elastic website',
    href: 'http://www.elastic.co/',
  },
  argTypes: {
    color: { control: 'select', options: COLORS },
    external: { control: 'boolean' },
  },
};

export const External: Story = {
  tags: ['vrt-only'],
  args: {
    children: 'Elastic website',
    href: 'http://www.elastic.co/',
    external: true,
    target: '_blank',
  },
};

export const AsButton: Story = {
  args: { children: 'Show details', onClick: () => {} },
  parameters: { vrt: { skip: true } },
};

export const OpenInNewWindow: Story = {
  args: {
    children: 'Elastic website',
    href: 'http://www.elastic.co/',
    target: '_blank',
  },
  parameters: { vrt: { skip: true } },
};

export const Colors: Story = {
  render: (_args: EuiLinkProps) => (
    <EuiFlexGroup gutterSize="m" responsive={false} wrap>
      <EuiFlexItem grow={false}>
        <EuiLink color="primary">Primary</EuiLink>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLink color="subdued">Subdued</EuiLink>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLink color="success">Success</EuiLink>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLink color="accent">Accent</EuiLink>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLink color="danger">Danger</EuiLink>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLink color="warning">Warning</EuiLink>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiLink color="text">Text</EuiLink>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: { children: 'Disabled link', disabled: true, onClick: () => {} },
  parameters: { vrt: { skip: true } },
};
