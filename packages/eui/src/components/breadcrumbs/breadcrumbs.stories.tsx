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

import type { EuiBreadcrumbsProps } from './types';
import { EuiBreadcrumbs } from './breadcrumbs';

const meta: Meta<EuiBreadcrumbsProps> = {
  title: 'Navigation/EuiBreadcrumbs',
  component: EuiBreadcrumbs,
  args: {
    // Component defaults
    type: 'page',
    max: 5,
    truncate: true,
    responsive: { xs: 1, s: 2, m: 4 },
    lastBreadcrumbIsCurrentPage: true,
  },
};

export default meta;
type Story = StoryObj<EuiBreadcrumbsProps>;

export const Playground: Story = {
  args: {
    breadcrumbs: [
      {
        text: 'Breadcrumb 1',
        href: '#',
      },
      {
        text: 'Breadcrumb 2',
        onClick: action('onClick'),
      },
      {
        text: 'Breadcrumb 3',
        href: '#',
      },
      {
        text: 'Breadcrumb 4',
      },
      {
        text: 'Current',
      },
    ],
  },
};

export const Documentation: Story = {
  args: { type: 'page' },
  argTypes: {
    type: { control: 'select', options: ['page', 'application'] },
  },
  render: ({ type }: EuiBreadcrumbsProps) => (
    <EuiBreadcrumbs
      aria-label="Breadcrumbs example"
      breadcrumbs={[
        { text: 'Animals', href: '#' },
        { text: 'Reptiles', href: '#' },
        { text: 'Boa constrictor' },
      ]}
      type={type}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const DarkMode: Story = {
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
  args: {
    ...Playground.args,
  },
};

export const Application: Story = {
  tags: ['vrt-only'],
  args: {
    ...Playground.args,
    type: 'application',
  },
};

export const ApplicationDarkMode: Story = {
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
  args: {
    ...Playground.args,
    type: 'application',
  },
};

export const ApplicationHighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    ...Playground.args,
    type: 'application',
  },
};

export const ApplicationHighContrastDark: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true, colorMode: 'dark' },
  args: {
    ...Playground.args,
    type: 'application',
  },
};
