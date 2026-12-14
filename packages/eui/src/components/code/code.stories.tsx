/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiCode, EuiCodeProps } from './code';

const meta: Meta<EuiCodeProps> = {
  title: 'Editors & Syntax/EuiCode',
  component: EuiCode,
  args: {
    // Component defaults
    transparentBackground: false,
  },
};

export default meta;
type Story = StoryObj<EuiCodeProps>;

export const Playground: Story = {
  args: {
    children: '<!-- Hello world -->',
  },
};

export const Documentation: Story = {
  args: { language: 'html', transparentBackground: false },
  argTypes: {
    language: {
      control: 'select',
      options: ['html', 'javascript', 'json', 'jsx', 'tsx', 'typescript'],
    },
    transparentBackground: { control: 'boolean' },
  },
  render: ({ language, transparentBackground }: EuiCodeProps) => (
    <EuiCode language={language} transparentBackground={transparentBackground}>
      {'<div>Hello</div>'}
    </EuiCode>
  ),
  parameters: { vrt: { skip: true } },
};
