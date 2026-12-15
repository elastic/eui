/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import type { EuiBreadcrumbsProps, EuiBreadcrumbProps } from './types';
import { EuiBreadcrumbs } from './breadcrumbs';
import React from 'react';
import { EuiContextMenuItem, EuiContextMenuPanel } from '../context_menu';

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

export const Basic: Story = {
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

export const Truncation: Story = {
  render: function Render(_args: EuiBreadcrumbsProps) {
    const breadcrumbs: EuiBreadcrumbProps[] = [
      { text: 'Animals', href: '#' },
      {
        text: 'Metazoans is a real mouthful, especially for creatures without mouths',
        href: '#',
      },
      { text: 'Chordates', href: '#' },
      {
        text: 'Nebulosa subspecies is also a real mouthful, especially for creatures without mouths',
      },
    ];

    return (
      <EuiBreadcrumbs
        aria-label="Breadcrumbs with long labels"
        breadcrumbs={breadcrumbs}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithPopover: Story = {
  render: function Render(_args: EuiBreadcrumbsProps) {
    const breadcrumbs: EuiBreadcrumbProps[] = [
      { text: 'Animals', href: '#' },
      {
        text: 'Reptiles',
        popoverContent: (closePopover) => (
          <EuiContextMenuPanel
            items={[
              <EuiContextMenuItem key="boa" onClick={closePopover}>
                Boa constrictor
              </EuiContextMenuItem>,
              <EuiContextMenuItem key="python" onClick={closePopover}>
                Python
              </EuiContextMenuItem>,
            ]}
          />
        ),
        popoverProps: { panelPaddingSize: 'none' },
      },
      { text: 'Boa constrictor' },
    ];

    return (
      <EuiBreadcrumbs
        aria-label="Breadcrumbs with a popover"
        breadcrumbs={breadcrumbs}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

const animalBreadcrumbs: EuiBreadcrumbProps[] = [
  { text: 'Animals', href: '#' },
  { text: 'Chordates', href: '#' },
  { text: 'Reptiles', href: '#' },
  { text: 'Snakes', href: '#' },
  { text: 'Boas', href: '#' },
  { text: 'Boa constrictor' },
];

export const MaxItems: Story = {
  args: { max: 3 },
  argTypes: {
    max: { control: 'number' },
  },
  render: ({ max }: EuiBreadcrumbsProps) => (
    <EuiBreadcrumbs
      aria-label="Breadcrumbs with a limit"
      breadcrumbs={animalBreadcrumbs}
      max={max}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Responsive: Story = {
  render: (_args: EuiBreadcrumbsProps) => (
    <EuiBreadcrumbs
      aria-label="Responsive breadcrumbs"
      breadcrumbs={animalBreadcrumbs}
    />
  ),
  parameters: { vrt: { skip: true } },
};
