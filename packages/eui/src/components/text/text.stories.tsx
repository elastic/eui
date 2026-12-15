/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { faker } from '@faker-js/faker';

faker.seed(42);

import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import { EuiText, EuiTextProps, TEXT_SIZES } from './text';
import React from 'react';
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

export const Basic: Story = {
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

export const LimitedLineLength: Story = {
  args: { grow: false },
  argTypes: {
    grow: { control: 'boolean' },
  },
  render: ({ grow }: EuiTextProps) => (
    <EuiText grow={grow}>
      <p>
        With grow set to false, the whole block gets a maximum width. Long
        paragraphs then wrap at a comfortable line length instead of stretching
        across the full width of the container, which makes them easier to read.
      </p>
    </EuiText>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithColor: Story = {
  render: (_args: EuiTextProps) => (
    <EuiText color="success">
      <p>
        All the text in the block is colored, including a <a href="#">link</a>.
      </p>
    </EuiText>
  ),
  parameters: { vrt: { skip: true } },
};
