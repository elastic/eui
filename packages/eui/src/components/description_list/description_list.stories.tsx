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

const listItems = Array.from({ length: 3 }, () => ({
  title: faker.lorem.sentence(),
  description: faker.lorem.sentences(2),
}));
import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import {
  CHILD_TYPES,
  EuiDescriptionListProps,
  TEXT_STYLES,
} from './description_list_types';
import { EuiDescriptionList } from './description_list';

const meta: Meta<EuiDescriptionListProps> = {
  title: 'Display/EuiDescriptionList',
  component: EuiDescriptionList,
  args: {
    align: 'left',
    compressed: false,
    textStyle: 'normal',
    type: 'row',
    rowGutterSize: 's',
    columnGutterSize: 's',
  },
};

export default meta;
type Story = StoryObj<EuiDescriptionListProps>;

export const Playground: Story = {
  args: {
    listItems,
  },
};
moveStorybookControlsToCategory(
  Playground,
  ['columnGutterSize', 'columnWidths'],
  'Column layout'
);
moveStorybookControlsToCategory(Playground, ['rowGutterSize'], 'Row layout');

export const Column: Story = {
  parameters: {
    controls: {
      include: [
        'align',
        'columnGutterSize',
        'columnWidths',
        'compressed',
        'descriptionProps',
        'textStyle',
        'titleProps',
        'type',
      ],
    },
  },
  args: {
    listItems,
    type: 'column',
  },
};

export const Row: Story = {
  parameters: {
    controls: {
      include: [
        'align',
        'compressed',
        'descriptionProps',
        'rowGutterSize',
        'textStyle',
        'titleProps',
        'type',
      ],
    },
  },
  args: {
    listItems,
    type: 'row',
  },
};

export const Inline: Story = {
  parameters: {
    controls: {
      include: ['align', 'compressed', 'descriptionProps', 'titleProps'],
    },
  },
  args: {
    listItems,
    type: 'inline',
  },
};

export const Documentation: Story = {
  args: { compressed: false, textStyle: 'normal', type: 'row' },
  argTypes: {
    compressed: { control: 'boolean' },
    textStyle: { control: 'select', options: TEXT_STYLES },
    type: { control: 'select', options: CHILD_TYPES },
  },
  render: ({ compressed, textStyle, type }: EuiDescriptionListProps) => (
    <EuiDescriptionList
      compressed={compressed}
      listItems={[
        { title: 'Name', description: 'The Elder Scrolls: Morrowind' },
        { title: 'Release date', description: '2002' },
      ]}
      textStyle={textStyle}
      type={type}
    />
  ),
  parameters: { vrt: { skip: true } },
};
