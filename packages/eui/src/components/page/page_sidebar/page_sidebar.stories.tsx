/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiSkeletonText } from '../../skeleton';
import { EuiPageSection } from '../page_section';
import { EuiPage } from '../page';

import { EuiPageSidebar, EuiPageSidebarProps } from './page_sidebar';
import { EuiPageBody } from '../page_body';

const meta: Meta<EuiPageSidebarProps> = {
  title: 'Layout/EuiPage/EuiPageSidebar',
  component: EuiPageSidebar,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    sticky: { control: 'boolean' },
  },
  args: {
    // Component defaults
    paddingSize: 'm', // The component default is actually 'none', but for nicer visuals in Storybook we'll set it to 'm'
    hasEmbellish: false,
    sticky: false,
    minWidth: 248,
    responsive: ['xs', 's'],
  },
};

export default meta;
type Story = StoryObj<EuiPageSidebarProps>;

export const Playground: Story = {
  render: ({ ...args }) => (
    <EuiPage
      css={({ euiTheme }) => ({
        backgroundColor: euiTheme.colors.emptyShade,
        minBlockSize: '150vh', // Used to test the sticky prop
      })}
    >
      <EuiPageSidebar {...args}>
        <EuiSkeletonText
          lines={10}
          size="m"
          isLoading={true}
          contentAriaLabel="Page sidebar mock text"
        />
      </EuiPageSidebar>
      <EuiPageSection />
    </EuiPage>
  ),
};

export const StickyOffset: Story = {
  parameters: { controls: { include: ['sticky'] } },
  args: {
    sticky: { offset: 50 },
  },
  argTypes: {
    sticky: {
      control: 'object',
    },
  },
  render: ({ ...args }) => (
    <EuiPage
      css={{
        minBlockSize: '150vh', // Used to test the sticky prop
      }}
    >
      <EuiPageSidebar
        css={({ euiTheme }) => ({
          backgroundColor: euiTheme.colors.emptyShade, // Setting white backgrounds helps see the offset
        })}
        {...args}
      >
        <EuiSkeletonText
          lines={10}
          size="m"
          isLoading={true}
          contentAriaLabel="Page sidebar mock text"
        />
      </EuiPageSidebar>
      <EuiPageSection color="plain">
        <EuiSkeletonText
          lines={10}
          size="m"
          isLoading={true}
          contentAriaLabel="Page body mock text"
        />
      </EuiPageSection>
    </EuiPage>
  ),
};

export const Basic: Story = {
  args: {
    hasEmbellish: false,
    paddingSize: 'm',
  },
  argTypes: {
    hasEmbellish: { control: 'boolean' },
    paddingSize: {
      control: 'select',
      options: ['none', 'xs', 's', 'm', 'l', 'xl'],
    },
  },
  render: ({ hasEmbellish, paddingSize }: EuiPageSidebarProps) => (
    <EuiPage>
      <EuiPageSidebar hasEmbellish={hasEmbellish} paddingSize={paddingSize}>
        Sidebar content
      </EuiPageSidebar>
      <EuiPageSection>Page content</EuiPageSection>
    </EuiPage>
  ),
  parameters: { vrt: { skip: true } },
};

export const Panelled: Story = {
  render: (_args: EuiPageSidebarProps) => (
    <EuiPage>
      <EuiPageSidebar>Sidebar content</EuiPageSidebar>
      <EuiPageBody panelled>
        <EuiPageSection>Page content</EuiPageSection>
      </EuiPageBody>
    </EuiPage>
  ),
  parameters: { vrt: { skip: true } },
};

export const Sticky: Story = {
  render: (_args: EuiPageSidebarProps) => (
    <EuiPage style={{ minBlockSize: 600 }}>
      <EuiPageSidebar sticky={{ offset: 0 }}>Sidebar content</EuiPageSidebar>
      <EuiPageSection>
        Scroll the page. The sidebar stays in view.
      </EuiPageSection>
    </EuiPage>
  ),
  parameters: { vrt: { skip: true } },
};

export const MinWidth: Story = {
  args: { minWidth: 300 },
  argTypes: { minWidth: { control: 'number' } },
  render: ({ minWidth }: EuiPageSidebarProps) => (
    <EuiPage>
      <EuiPageSidebar minWidth={minWidth} paddingSize="m">
        Sidebar content
      </EuiPageSidebar>
      <EuiPageSection>Page content</EuiPageSection>
    </EuiPage>
  ),
  parameters: { vrt: { skip: true } },
};
