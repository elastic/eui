/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { moveStorybookControlsToCategory } from '../../../../.storybook/utils';
import { EuiButton } from '../../button';
import { EuiPageHeader, EuiPageHeaderProps } from '../page_header';
import { EuiPageHeaderSection } from './page_header_section';
import { EuiTitle } from '../../title';
import { EuiIcon } from '../../icon';

const meta: Meta<EuiPageHeaderProps> = {
  title: 'Layout/EuiPage/EuiPageHeader/EuiPageHeader',
  component: EuiPageHeader,
  argTypes: {
    alignItems: {
      control: 'select',
      options: ['center', 'bottom', 'top', 'stretch', undefined],
    },
    pageTitleProps: { control: 'object' },
    breadcrumbProps: { control: 'object' },
    tabsProps: { control: 'object' },
    restrictWidth: {
      control: 'select',
      options: [true, false, 500, 900, 1800, '25%', '50%', '75%'],
    },
  },
  args: {
    // Component defaults
    paddingSize: 'none',
    responsive: true,
    restrictWidth: false,
    alignItems: undefined,
  },
};

moveStorybookControlsToCategory(
  meta,
  [
    'pageTitle',
    'pageTitleProps',
    'iconType',
    'iconProps',
    'breadcrumbs',
    'breadcrumbProps',
    'tabs',
    'tabsProps',
    'description',
    'responsive',
    'alignItems',
    'rightSideItems',
    'rightSideGroupProps',
    'children',
  ],
  'EuiPageHeaderContent props'
);

export default meta;
type Story = StoryObj<EuiPageHeaderProps>;

const tabs = [
  {
    label: 'Tab 1',
    isSelected: true,
  },
  {
    label: 'Tab 2',
  },
];

const breadcrumbs = [
  {
    text: 'Breadcrumb 1',
    href: '#',
  },
  {
    text: 'Breadcrumb 2',
    href: '#',
  },
  {
    text: 'Current',
    href: '#',
  },
];

export const Playground: Story = {
  args: {
    pageTitle: 'Page title',
    iconType: 'logoKibana',
    description: 'Example of a description.',
    bottomBorder: 'extended',
    rightSideItems: [
      <EuiButton fill>Add something</EuiButton>,
      <EuiButton>Do something</EuiButton>,
    ],
    tabs,
    breadcrumbs,
  },
};

export const WithTabs: Story = {
  render: function Render() {
    return (
      <EuiPageHeader
        description="Describes the selected tab."
        tabs={[{ label: 'Tab 1', isSelected: true }, { label: 'Tab 2' }]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithBreadcrumbs: Story = {
  render: function Render() {
    return (
      <EuiPageHeader
        breadcrumbs={[
          {
            text: (
              <>
                <EuiIcon size="s" type="chevronSingleLeft" aria-hidden={true} />{' '}
                Return
              </>
            ),
            color: 'primary',
            'aria-current': false,
            href: '#',
            onClick: (e) => e.preventDefault(),
          },
        ]}
        description="Describes the current page."
        pageTitle="Page title"
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Basic: Story = {
  args: {
    bottomBorder: true,
    description: 'Describes the current page.',
    pageTitle: 'Page title',
  },
  argTypes: {
    bottomBorder: { control: 'select', options: [true, false, 'extended'] },
    description: { control: 'text' },
    pageTitle: { control: 'text' },
  },
  render: ({ bottomBorder, description, pageTitle }: EuiPageHeaderProps) => (
    <EuiPageHeader
      bottomBorder={bottomBorder}
      description={description}
      pageTitle={pageTitle}
      rightSideItems={[
        <EuiButton fill>Add something</EuiButton>,
        <EuiButton>Do something</EuiButton>,
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithIcon: Story = {
  args: { alignItems: 'center' },
  argTypes: {
    alignItems: {
      control: 'select',
      options: ['center', 'bottom', 'top', 'stretch'],
    },
  },
  render: ({ alignItems }: EuiPageHeaderProps) => (
    <EuiPageHeader
      alignItems={alignItems}
      description="Describes the current page."
      iconType="gear"
      pageTitle="Page title"
      rightSideItems={[<EuiButton fill>Add something</EuiButton>]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const CustomSections: Story = {
  render: (_args: EuiPageHeaderProps) => (
    <EuiPageHeader>
      <EuiPageHeaderSection>
        <EuiTitle size="l">
          <h1>Custom title</h1>
        </EuiTitle>
      </EuiPageHeaderSection>
      <EuiPageHeaderSection>
        <EuiButton fill>Add something</EuiButton>
      </EuiPageHeaderSection>
    </EuiPageHeader>
  ),
  parameters: { vrt: { skip: true } },
};
