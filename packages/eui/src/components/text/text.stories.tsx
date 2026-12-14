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

import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import { EuiText, EuiTextProps, TEXT_SIZES } from './text';
import { ALIGNMENTS } from './text_align';

const meta: Meta<EuiTextProps> = {
  title: 'Display/EuiText/EuiText',
  component: EuiText,
  argTypes: {
    color: { control: 'text' },
  },
  args: {
    size: 's',
    grow: true,
    textAlign: 'left',
    component: 'div',
  },
};
moveStorybookControlsToCategory(meta, ['color'], 'EuiTextColor props');
moveStorybookControlsToCategory(meta, ['textAlign'], 'EuiTextAlign props');

export default meta;
type Story = StoryObj<EuiTextProps>;

export const Playground: Story = {
  args: {
    children: faker.lorem.sentences(3),
  },
};

export const Documentation: Story = {
  args: { size: 's', textAlign: 'left' },
  argTypes: {
    size: { control: 'select', options: TEXT_SIZES },
    textAlign: { control: 'select', options: ALIGNMENTS },
  },
  render: ({ size, textAlign }: EuiTextProps) => (
    <EuiText size={size} textAlign={textAlign}>
      <h2>Heading</h2>
      <p>
        A paragraph with a <a href="#">link</a> and <code>inline code</code>.
      </p>
      <ul>
        <li>List item one</li>
        <li>List item two</li>
      </ul>
    </EuiText>
  ),
  parameters: { vrt: { skip: true } },
};
