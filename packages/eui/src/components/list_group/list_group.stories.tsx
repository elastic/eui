/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import { EuiListGroup, EuiListGroupProps } from './list_group';
import { EuiListGroupItem, COLORS } from './list_group_item';

const meta: Meta<EuiListGroupProps> = {
  title: 'Display/EuiListGroup/EuiListGroup',
  component: EuiListGroup,
  args: {
    bordered: false,
    color: 'text',
    wrapText: false,
    maxWidth: true,
    showToolTips: false,
  },
};
moveStorybookControlsToCategory(meta, ['color'], 'EuiListGroupItem props');

export default meta;
type Story = StoryObj<EuiListGroupProps>;

export const Playground: Story = {
  args: {
    children: [
      <EuiListGroupItem label="First item" />,
      <EuiListGroupItem label="Second item" />,
      <EuiListGroupItem label="Third item" isActive />,
      <EuiListGroupItem label="Fourth item" isDisabled />,
    ],
  },
  argTypes: {
    bordered: { control: 'boolean' },
    color: { control: 'select', options: COLORS },
  },
};

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  args: {
    children: [
      <EuiListGroupItem
        label="List group item (clickable)"
        iconType="info"
        onClick={() => {}}
      />,
      <EuiListGroupItem
        label="List group item (link)"
        href="/"
        iconType="info"
      />,
      <EuiListGroupItem
        label="List group item (link, external)"
        href="/"
        target="_blank"
        iconType="info"
      />,
      <EuiListGroupItem label="List group item" iconType="info" isActive />,
      <EuiListGroupItem
        label="List group item (disabled)"
        iconType="info"
        isDisabled
      />,

      <EuiListGroupItem
        label="List group item (clickable) with extra action"
        iconType="info"
        onClick={() => {}}
        extraAction={{
          iconType: 'ellipsis',
          alwaysShow: true,
          'aria-label': 'extra action',
        }}
      />,
      <EuiListGroupItem
        label="List group item (link) with extra action"
        href="/"
        iconType="info"
        extraAction={{
          iconType: 'ellipsis',
          alwaysShow: true,
          'aria-label': 'extra action',
        }}
      />,
      <EuiListGroupItem
        label="List group item with extra action"
        iconType="info"
        extraAction={{
          iconType: 'ellipsis',
          alwaysShow: true,
          'aria-label': 'extra action',
        }}
        isActive
      />,
      <EuiListGroupItem
        label="List group item (disabled) with extra action"
        iconType="info"
        extraAction={{
          iconType: 'ellipsis',
          alwaysShow: true,
          'aria-label': 'extra action',
        }}
        isDisabled
      />,
    ],
  },
};

export const TruncatedLabels: Story = {
  render: function Render() {
    return (
      <EuiListGroup maxWidth="200px" showToolTips>
        <EuiListGroupItem
          label="A long label that is cut off in a narrow container"
          onClick={() => {}}
        />
        <EuiListGroupItem label="Short label" onClick={() => {}} />
      </EuiListGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ExtraAction: Story = {
  render: function Render() {
    const [favorites, setFavorites] = useState<string[]>(['maps']);

    const toggleFavorite = (id: string) =>
      setFavorites((current) =>
        current.includes(id)
          ? current.filter((item) => item !== id)
          : [...current, id]
      );

    const items = [
      { id: 'dashboard', label: 'Dashboard', iconType: 'dashboardApp' },
      { id: 'maps', label: 'Maps', iconType: 'gisApp' },
      { id: 'lens', label: 'Lens', iconType: 'lensApp' },
    ];

    return (
      <EuiListGroup maxWidth={288}>
        {items.map(({ id, label, iconType }) => {
          const isFavorite = favorites.includes(id);

          return (
            <EuiListGroupItem
              key={id}
              label={label}
              iconType={iconType}
              onClick={() => {}}
              extraAction={{
                color: 'text',
                iconType: isFavorite ? 'starFill' : 'star',
                iconSize: 's',
                alwaysShow: isFavorite,
                'aria-label': isFavorite
                  ? `Remove ${label} from favorites`
                  : `Add ${label} to favorites`,
                onClick: () => toggleFavorite(id),
              }}
            />
          );
        })}
      </EuiListGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ListOfLinks: Story = {
  render: (_args: EuiListGroupProps) => (
    <EuiListGroup
      listItems={[
        {
          label: 'Documentation',
          href: 'https://www.elastic.co/docs',
          iconType: 'documentation',
        },
        {
          label: 'Elastic',
          href: 'https://www.elastic.co',
          iconType: 'logoElastic',
          external: true,
        },
        {
          label: 'Source code',
          href: 'https://github.com/elastic/eui',
          iconType: 'logoGithub',
          external: true,
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const ItemColor: Story = {
  args: { color: 'subdued' },
  argTypes: { color: { control: 'select', options: COLORS } },
  render: ({ color }: EuiListGroupProps) => (
    <EuiListGroup color={color}>
      <EuiListGroupItem label="First item" onClick={() => {}} />
      <EuiListGroupItem label="Second item" onClick={() => {}} />
      <EuiListGroupItem color="primary" label="Third item" onClick={() => {}} />
    </EuiListGroup>
  ),
  parameters: { vrt: { skip: true } },
};
