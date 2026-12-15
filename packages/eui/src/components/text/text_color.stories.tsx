/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { faker } from '@faker-js/faker';

faker.seed(42);

import { hideStorybookControls } from '../../../.storybook/utils';
import { EuiText } from './text';
import { EuiTextColor, EuiTextColorProps, COLORS } from './text_color';

const meta: Meta<EuiTextColorProps> = {
  title: 'Display/EuiText/EuiTextColor',
  component: EuiTextColor,
  argTypes: {
    color: { control: 'text' },
  },
  args: {
    color: 'default',
    component: 'span',
    cloneElement: false,
  },
};
hideStorybookControls(meta, ['aria-label']);

export default meta;
type Story = StoryObj<EuiTextColorProps>;

export const Playground: Story = {
  args: {
    children: faker.lorem.sentences(3),
  },
};

export const CloneElement: Story = {
  parameters: {
    controls: {
      include: ['color', 'cloneElement'],
    },
  },
  args: {
    children: (
      <p>Inspect this text via devtools to see the DOM/element tag change.</p>
    ),
    cloneElement: true,
  },
};

export const Basic: Story = {
  args: { color: 'success' },
  argTypes: {
    color: { control: 'select', options: COLORS },
  },
  render: ({ color }: EuiTextColorProps) => (
    <EuiTextColor color={color}>Example text</EuiTextColor>
  ),
  parameters: { vrt: { skip: true } },
};

export const InText: Story = {
  render: (_args: EuiTextColorProps) => (
    <EuiText>
      <p>
        Only <EuiTextColor color="danger">this part</EuiTextColor> of the
        sentence is colored.
      </p>
    </EuiText>
  ),
  parameters: { vrt: { skip: true } },
};
