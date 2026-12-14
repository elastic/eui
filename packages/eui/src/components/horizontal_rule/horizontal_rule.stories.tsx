/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { hideStorybookControls } from '../../../.storybook/utils';
import { EuiText } from '../text';
import {
  EuiHorizontalRule,
  EuiHorizontalRuleProps,
  MARGINS,
  SIZES,
} from './horizontal_rule';

const meta: Meta<EuiHorizontalRuleProps> = {
  title: 'Layout/EuiHorizontalRule',
  component: EuiHorizontalRule,
  decorators: [
    (Story) => (
      // Wrap in a fixed-width container to ensure a clear VRT snapshot
      <div style={{ width: 400 }}>
        <Story />
      </div>
    ),
  ],
  // Component defaults
  args: {
    size: 'full',
    margin: 'l',
  },
};

export default meta;
type Story = StoryObj<EuiHorizontalRuleProps>;

export const Playground: Story = {};
hideStorybookControls(Playground, ['aria-label']);

export const Documentation: Story = {
  args: {
    margin: 'l',
    size: 'half',
  },
  argTypes: {
    margin: { control: 'select', options: MARGINS },
    size: { control: 'select', options: SIZES },
  },
  render: ({ margin, size }: EuiHorizontalRuleProps) => (
    <EuiHorizontalRule margin={margin} size={size} />
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationCollapsingMargins: Story = {
  render: (_args: EuiHorizontalRuleProps) => (
    <EuiText>
      <p>Text above the rule.</p>
      <EuiHorizontalRule margin="l" />
      <p>Text below the rule.</p>
    </EuiText>
  ),
  parameters: { vrt: { skip: true } },
};
