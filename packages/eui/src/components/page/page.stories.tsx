/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFlexGroup } from '../flex';
import { EuiSkeletonText } from '../skeleton';
import { EuiPageSidebar } from './page_sidebar';
import { EuiPageBody } from './page_body';
import { EuiPageSection } from './page_section';
import { EuiPage, EuiPageProps } from './page';
import { EuiEmptyPrompt } from '../empty_prompt';
import { EuiPageHeader } from './page_header';

const meta: Meta<EuiPageProps> = {
  title: 'Layout/EuiPage/EuiPage',
  component: EuiPage,
  argTypes: {
    restrictWidth: { control: 'boolean' },
  },
  args: {
    // Component defaults
    paddingSize: 'none',
    grow: true,
    direction: 'row',
    restrictWidth: false,
    color: 'transparent',
  },
};

export default meta;
type Story = StoryObj<EuiPageProps>;

export const Playground: Story = {
  render: ({ ...args }) => (
    <EuiFlexGroup
      direction="column"
      css={() => ({
        minBlockSize: '100vh',
      })}
    >
      <EuiPage {...args}>{_pageContent}</EuiPage>
    </EuiFlexGroup>
  ),
};

export const RestrictWidth: Story = {
  parameters: { controls: { include: ['restrictWidth'] } },
  args: {
    restrictWidth: '80vw',
  },
  render: ({ ...args }) => <EuiPage {...args}>{_pageContent}</EuiPage>,
};

// Shared page children
const _pageContent = (
  <>
    <EuiPageSidebar paddingSize="l">
      <EuiSkeletonText
        lines={10}
        size="m"
        isLoading={true}
        contentAriaLabel="Page sidebar mock text"
      />
    </EuiPageSidebar>
    <EuiPageBody paddingSize="none" panelled={true}>
      <EuiPageSection
        contentProps={{
          css: { inlineSize: '100vw', maxInlineSize: '100%' },
        }}
      >
        <EuiSkeletonText
          lines={10}
          size="m"
          isLoading={true}
          contentAriaLabel="Page body mock text"
        />
      </EuiPageSection>
    </EuiPageBody>
  </>
);

export const Basic: Story = {
  args: {
    direction: 'row',
    paddingSize: 'm',
  },
  argTypes: {
    direction: { control: 'select', options: ['row', 'column'] },
    paddingSize: {
      control: 'select',
      options: ['none', 'xs', 's', 'm', 'l', 'xl'],
    },
  },
  render: ({ direction, paddingSize }: EuiPageProps) => (
    <EuiPage direction={direction} paddingSize={paddingSize}>
      <EuiPageBody>
        <EuiPageSection>Page content</EuiPageSection>
      </EuiPageBody>
    </EuiPage>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithSidebar: Story = {
  render: function Render() {
    return (
      <EuiPage>
        <EuiPageSidebar>Sidebar</EuiPageSidebar>
        <EuiPageBody panelled>
          <EuiPageSection>
            <EuiSkeletonText />
          </EuiPageSection>
        </EuiPageBody>
      </EuiPage>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Configuration: Story = {
  render: function Render() {
    return (
      <EuiPage>
        <EuiPageSidebar paddingSize="l">Sidebar</EuiPageSidebar>
        <EuiPageBody panelled>
          <EuiPageSection bottomBorder>
            <EuiPageHeader pageTitle="Page title" />
          </EuiPageSection>
          <EuiPageSection alignment="center" color="plain" grow>
            <EuiEmptyPrompt color="subdued" title={<h2>No data</h2>} />
          </EuiPageSection>
        </EuiPageBody>
      </EuiPage>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const NoGrow: Story = {
  args: { grow: false },
  argTypes: { grow: { control: 'boolean' } },
  render: ({ grow }: EuiPageProps) => (
    <EuiFlexGroup direction="column" style={{ blockSize: 240 }}>
      <EuiPage grow={grow}>
        <EuiPageBody panelled>
          <EuiPageSection>Page content</EuiPageSection>
        </EuiPageBody>
      </EuiPage>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const RestrictedWidth: Story = {
  render: () => (
    <EuiPage restrictWidth={400}>
      <EuiPageBody panelled>
        <EuiPageSection>Page content</EuiPageSection>
      </EuiPageBody>
    </EuiPage>
  ),
  parameters: { vrt: { skip: true } },
};
