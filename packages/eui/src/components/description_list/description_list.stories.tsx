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

const listItems = Array.from({ length: 3 }, () => ({
  title: faker.lorem.sentence(),
  description: faker.lorem.sentences(2),
}));
import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import {
  EuiDescriptionListProps,
  ALIGNMENTS,
  CHILD_TYPES,
  COLUMN_GUTTER_SIZES,
  ROW_GUTTER_SIZES,
  TEXT_STYLES,
} from './description_list_types';
import { EuiDescriptionList } from './description_list';
import React from 'react';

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

export const Basic: Story = {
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

export const ColumnWidths: Story = {
  render: (_args: EuiDescriptionListProps) => (
    <EuiDescriptionList
      columnWidths={[1, 3]}
      listItems={[
        { title: 'Name', description: 'The Elder Scrolls: Morrowind' },
        { title: 'Release date', description: '2002' },
      ]}
      type="column"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Spacing: Story = {
  args: { columnGutterSize: 'm', rowGutterSize: 'm' },
  argTypes: {
    columnGutterSize: { control: 'select', options: COLUMN_GUTTER_SIZES },
    rowGutterSize: { control: 'select', options: ROW_GUTTER_SIZES },
  },
  render: ({ columnGutterSize, rowGutterSize }: EuiDescriptionListProps) => (
    <EuiDescriptionList
      columnGutterSize={columnGutterSize}
      listItems={[
        { title: 'Name', description: 'The Elder Scrolls: Morrowind' },
        { title: 'Release date', description: '2002' },
      ]}
      rowGutterSize={rowGutterSize}
      type="column"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Alignment: Story = {
  args: { align: 'center' },
  argTypes: {
    align: { control: 'select', options: ALIGNMENTS },
  },
  render: ({ align }: EuiDescriptionListProps) => (
    <EuiDescriptionList
      align={align}
      listItems={[
        { title: 'Name', description: 'The Elder Scrolls: Morrowind' },
        { title: 'Release date', description: '2002' },
      ]}
      type="column"
    />
  ),
  parameters: { vrt: { skip: true } },
};
