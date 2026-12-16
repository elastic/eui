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
import { EuiAvatarGroup, EuiAvatarGroupProps } from './avatar_group';

const meta: Meta<EuiAvatarGroupProps> = {
  title: 'Display/EuiAvatarGroup',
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

const avatars = [
  { name: "April O'Neil" },
  { name: 'Leonardo' },
  { name: 'Michelangelo', initials: 'Mi' },
  { name: 'Raphael' },
  { name: 'Donatello' },
];

export const Playground: Story = {
  args: {
    legend: 'Team members',
    avatars,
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
          <EuiAvatarGroup legend="Team members" avatars={avatars} />
          <EuiAvatarGroup
            legend="Team members (s)"
            size="s"
            avatars={avatars}
          />
        </KitchenSinkRow>

        <KitchenSinkRow label="total={150}">
          <EuiAvatarGroup legend="Watchers" total={150} avatars={avatars} />
          <EuiAvatarGroup
            legend="Watchers (s)"
            total={150}
            size="s"
            avatars={avatars}
          />
        </KitchenSinkRow>

        <KitchenSinkRow label="two avatars">
          <EuiAvatarGroup
            legend="Pair"
            avatars={[{ name: 'Raphael' }, { name: 'Donatello' }]}
          />
        </KitchenSinkRow>

        <KitchenSinkRow label='type="space"'>
          <EuiAvatarGroup
            legend="Spaces"
            type="space"
            total={8}
            avatars={[
              { name: 'Marketing' },
              { name: 'Engineering' },
              { name: 'Sales' },
            ]}
          />
        </KitchenSinkRow>

        <KitchenSinkRow label="disableExpand, in a tight container">
          <EuiPanel hasBorder paddingSize="s" hasShadow={false} grow={false}>
            <EuiAvatarGroup
              legend="Assignees"
              disableExpand
              avatars={avatars}
            />
          </EuiPanel>
        </KitchenSinkRow>

        <KitchenSinkRow label="next to a title, with room to expand">
          <EuiFlexGroup gutterSize="m" alignItems="center" responsive={false}>
            <EuiTitle size="s">
              <h2>Investigation</h2>
            </EuiTitle>
            <EuiAvatarGroup
              legend="Investigation assignees"
              avatars={avatars}
            />
          </EuiFlexGroup>
        </KitchenSinkRow>
      </EuiFlexGroup>
    );
  },
};
