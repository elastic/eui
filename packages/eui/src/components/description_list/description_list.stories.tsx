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
import { EuiDescriptionListProps } from './description_list_types';
import { EuiDescriptionList } from './description_list';
import { EuiDescriptionListTitle } from './description_list_title';
import { EuiDescriptionListDescription } from './description_list_description';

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

/**
 * Renders `EuiDescriptionListTitle` and `EuiDescriptionListDescription`
 * children with fixed text. Used by `@elastic/eui-test-helpers` specs.
 */
export const Children: Story = {
  render: (args) => (
    <EuiDescriptionList {...args}>
      <EuiDescriptionListTitle>Name</EuiDescriptionListTitle>
      <EuiDescriptionListDescription>First</EuiDescriptionListDescription>
      <EuiDescriptionListTitle>Name 2</EuiDescriptionListTitle>
      <EuiDescriptionListDescription>Second</EuiDescriptionListDescription>
      <EuiDescriptionListTitle>Other</EuiDescriptionListTitle>
      <EuiDescriptionListDescription>Third</EuiDescriptionListDescription>
    </EuiDescriptionList>
  ),
};
