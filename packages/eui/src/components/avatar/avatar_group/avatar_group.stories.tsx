/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiCode } from '../../code';
import { EuiFlexGroup } from '../../flex';
import { EuiPanel } from '../../panel';
import { EuiTitle } from '../../title';
import { EuiAvatar } from '../avatar';
import { EuiAvatarGroup, EuiAvatarGroupProps } from './avatar_group';

const meta: Meta<EuiAvatarGroupProps> = {
  title: 'Display/EuiAvatar/EuiAvatarGroup',
  component: EuiAvatarGroup,
  args: {
    // Component defaults
    size: 'm',
    type: 'user',
    max: 4,
    disableExpand: false,
  },
};

export default meta;
type Story = StoryObj<EuiAvatarGroupProps>;

const avatars = (
  <>
    <EuiAvatar name="April O'Neil" />
    <EuiAvatar name="Leonardo" />
    <EuiAvatar name="Michelangelo" initials="Mi" />
    <EuiAvatar name="Raphael" />
    <EuiAvatar name="Donatello" />
  </>
);

export const Playground: Story = {
  args: {
    legend: 'Team members',
    children: avatars,
  },
};

const KitchenSinkRow = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <EuiFlexGroup direction="column" gutterSize="s" alignItems="flexStart">
    <EuiCode transparentBackground>{label}</EuiCode>
    {children}
  </EuiFlexGroup>
);

export const KitchenSink: Story = {
  parameters: {
    controls: {
      disable: true,
    },
  },
  render() {
    return (
      <EuiFlexGroup direction="column" gutterSize="l" alignItems="flexStart">
        <KitchenSinkRow label='size="m" | size="s"'>
          <EuiAvatarGroup legend="Team members">{avatars}</EuiAvatarGroup>
          <EuiAvatarGroup legend="Team members (s)" size="s">
            {avatars}
          </EuiAvatarGroup>
        </KitchenSinkRow>

        <KitchenSinkRow label="total={150}">
          <EuiAvatarGroup legend="Watchers" total={150}>
            {avatars}
          </EuiAvatarGroup>
          <EuiAvatarGroup legend="Watchers (s)" total={150} size="s">
            {avatars}
          </EuiAvatarGroup>
        </KitchenSinkRow>

        <KitchenSinkRow label="two avatars">
          <EuiAvatarGroup legend="Pair">
            <EuiAvatar name="Raphael" />
            <EuiAvatar name="Donatello" />
          </EuiAvatarGroup>
        </KitchenSinkRow>

        <KitchenSinkRow label='type="space"'>
          <EuiAvatarGroup legend="Spaces" type="space" total={8}>
            <EuiAvatar name="Marketing" />
            <EuiAvatar name="Engineering" />
            <EuiAvatar name="Sales" />
          </EuiAvatarGroup>
        </KitchenSinkRow>

        <KitchenSinkRow label="disableExpand, in a tight container">
          <EuiPanel hasBorder paddingSize="s" hasShadow={false} grow={false}>
            <EuiAvatarGroup legend="Assignees" disableExpand>
              {avatars}
            </EuiAvatarGroup>
          </EuiPanel>
        </KitchenSinkRow>

        <KitchenSinkRow label="next to a title, with room to expand">
          <EuiFlexGroup gutterSize="m" alignItems="center" responsive={false}>
            <EuiTitle size="s">
              <h2>Investigation</h2>
            </EuiTitle>
            <EuiAvatarGroup legend="Investigation assignees">
              {avatars}
            </EuiAvatarGroup>
          </EuiFlexGroup>
        </KitchenSinkRow>
      </EuiFlexGroup>
    );
  },
};
