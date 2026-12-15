/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiFlexGroup } from '../../flex';
import { EuiPanel } from '../../panel';
import { EuiSkeletonText } from '../../skeleton';
import { EuiPageSection, EuiPageSectionProps } from '../page_section';

const meta: Meta<EuiPageSectionProps> = {
  title: 'Layout/EuiPage/EuiPageSection',
  component: EuiPageSection,
  argTypes: {
    bottomBorder: { control: 'select', options: [true, false, 'extended'] },
  },
  args: {
    // Component defaults
    restrictWidth: false,
    color: 'plain', // The component default is actually 'transparent', but for the purposes of easier testing in Storybook we'll set it to plain
    paddingSize: 'l',
    alignment: 'top',
    grow: false,
    component: 'section', // This is not a component default, but for the purposes of easier testing in the DOM in Storybook we'll set it to section
  },
};

export default meta;
type Story = StoryObj<EuiPageSectionProps>;

export const Playground: Story = {
  render: ({ ...args }) => (
    // Block size demos the grow prop
    <EuiFlexGroup direction="column" css={{ blockSize: '100vh' }}>
      <EuiPageSection css={{ blockSize: '50vh' }} {...args}>
        <EuiSkeletonText
          lines={3}
          size="m"
          isLoading={true}
          contentAriaLabel="Page sidebar mock text"
          css={{ inlineSize: '50vw', maxWidth: '100%', display: 'block' }} // This demos the alignment prop
        />
      </EuiPageSection>
    </EuiFlexGroup>
  ),
};

/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

export const Basic: Story = {
  args: {
    bottomBorder: 'extended',
    paddingSize: 'l',
  },
  argTypes: {
    bottomBorder: { control: 'select', options: [true, false, 'extended'] },
    paddingSize: {
      control: 'select',
      options: ['none', 'xs', 's', 'm', 'l', 'xl'],
    },
  },
  render: ({ bottomBorder, paddingSize }: EuiPageSectionProps) => (
    <EuiPageSection bottomBorder={bottomBorder} paddingSize={paddingSize}>
      Section content
    </EuiPageSection>
  ),
  parameters: { vrt: { skip: true } },
};

export const Grow: Story = {
  render: (_args: EuiPageSectionProps) => (
    <EuiFlexGroup direction="column" gutterSize="none" css={{ blockSize: 240 }}>
      <EuiPageSection color="subdued">Section content</EuiPageSection>
      <EuiPageSection color="plain" grow>
        Grows to fill the free space.
      </EuiPageSection>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const RestrictWidth: Story = {
  render: (_args: EuiPageSectionProps) => (
    <EuiPageSection color="subdued" restrictWidth={400}>
      <EuiPanel>Content limited to 400px</EuiPanel>
    </EuiPageSection>
  ),
  parameters: { vrt: { skip: true } },
};

export const Alignment: Story = {
  args: { alignment: 'center' },
  argTypes: {
    alignment: {
      control: 'select',
      options: ['top', 'center', 'horizontalCenter'],
    },
  },
  render: ({ alignment }: EuiPageSectionProps) => (
    <EuiPageSection
      alignment={alignment}
      color="subdued"
      css={{ blockSize: 160 }}
    >
      Section content
    </EuiPageSection>
  ),
  parameters: { vrt: { skip: true } },
};
