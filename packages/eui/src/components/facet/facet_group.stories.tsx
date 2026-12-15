/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFacetButton } from './facet_button';
import { EuiAvatar } from '../avatar';
import {
  EuiFacetGroup,
  EuiFacetGroupProps,
  GUTTER_SIZES,
  LAYOUTS,
} from './facet_group';

const meta: Meta<EuiFacetGroupProps> = {
  title: 'Navigation/EuiFacetGroup',
  component: EuiFacetGroup,
  args: {
    // Component defaults
    layout: 'vertical',
    gutterSize: 'm',
  },
};

export default meta;
type Story = StoryObj<EuiFacetGroupProps>;

const childButton = <EuiFacetButton quantity={1}>Facet button</EuiFacetButton>;

export const Playground: Story = {
  args: {
    children: (
      <>
        {childButton}
        {childButton}
        {childButton}
      </>
    ),
  },
};

export const Basic: Story = {
  args: { gutterSize: 'm', layout: 'vertical' },
  argTypes: {
    gutterSize: { control: 'select', options: GUTTER_SIZES },
    layout: { control: 'select', options: LAYOUTS },
  },
  render: ({ gutterSize, layout }: EuiFacetGroupProps) => (
    <EuiFacetGroup
      gutterSize={gutterSize}
      layout={layout}
      style={{ maxWidth: 200 }}
    >
      <EuiFacetButton quantity={6}>Simple, no icon</EuiFacetButton>
      <EuiFacetButton quantity={6} isSelected>
        Simple, selected
      </EuiFacetButton>
      <EuiFacetButton quantity={60}>Another facet</EuiFacetButton>
    </EuiFacetGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithIcons: Story = {
  render: (_args: EuiFacetGroupProps) => (
    <EuiFacetGroup style={{ maxWidth: 200 }}>
      <EuiFacetButton
        icon={<EuiAvatar name="Alice" size="s" type="space" />}
        quantity={6}
      >
        Alice
      </EuiFacetButton>
      <EuiFacetButton
        icon={<EuiAvatar name="Bob" size="s" type="space" />}
        quantity={12}
      >
        Bob
      </EuiFacetButton>
      <EuiFacetButton
        icon={<EuiAvatar name="Carol" size="s" type="space" />}
        quantity={3}
      >
        Carol
      </EuiFacetButton>
    </EuiFacetGroup>
  ),
  parameters: { vrt: { skip: true } },
};
