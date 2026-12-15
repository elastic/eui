/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { faker } from '@faker-js/faker';

faker.seed(42);

import {
  enableFunctionToggleControls,
  hideStorybookControls,
} from '../../../../.storybook/utils';
import { EuiSpacer } from '../../spacer';
import { EuiText } from '../../text';

import {
  EuiTabbedContent,
  EuiTabbedContentProps,
  EuiTabbedContentTab,
} from './tabbed_content';
import { EuiButton } from '../../button';
import { EuiIcon } from '../../icon';
import { EuiNotificationBadge } from '../../badge';
import { SIZES } from '../tabs';

const tabs = [
  {
    id: 'tab--1',
    name: 'Tab 1',
    content: (
      <>
        <EuiSpacer />
        <EuiText>
          <h2>Tab 1</h2>
          <p>{faker.lorem.paragraph(3)}</p>
        </EuiText>
      </>
    ),
  },
  {
    id: 'tab--2',
    name: 'Tab 2',
    content: (
      <>
        <EuiSpacer />
        <EuiText>
          <h2>Tab 2</h2>
          <p>{faker.lorem.paragraph(3)}</p>
        </EuiText>
      </>
    ),
  },
  {
    id: 'tab--3',
    name: 'Tab 3',
    content: (
      <>
        <EuiSpacer />
        <EuiText>
          <h2>Tab 3</h2>
          <p>{faker.lorem.paragraph(3)}</p>
        </EuiText>
      </>
    ),
  },
];

const meta: Meta<EuiTabbedContentProps> = {
  title: 'Navigation/EuiTabbedContent',
  component: EuiTabbedContent,
  args: {
    autoFocus: 'initial',
    expand: false,
    size: 'm',
  },
};
enableFunctionToggleControls(meta, ['onTabClick']);
hideStorybookControls(meta, ['aria-label']);

export default meta;
type Story = StoryObj<EuiTabbedContentProps>;

export const Playground: Story = {
  args: {
    tabs,
    initialSelectedTab: tabs[0],
  },
};

export const Controlled: Story = {
  render: function Render() {
    const controlledTabs: EuiTabbedContentTab[] = [
      {
        id: 'cobalt',
        name: 'Cobalt',
        content: <EuiText>Cobalt content</EuiText>,
      },
      {
        id: 'dextrose',
        name: 'Dextrose',
        content: <EuiText>Dextrose content</EuiText>,
      },
      {
        id: 'hydrogen',
        name: 'Hydrogen',
        content: <EuiText>Hydrogen content</EuiText>,
      },
    ];
    const [selectedTab, setSelectedTab] = useState<EuiTabbedContentTab>(
      controlledTabs[0]
    );

    const cycleTab = () => {
      const index = controlledTabs.indexOf(selectedTab);
      setSelectedTab(
        controlledTabs[index < controlledTabs.length - 1 ? index + 1 : 0]
      );
    };

    return (
      <>
        <EuiButton onClick={cycleTab}>Next tab</EuiButton>
        <EuiSpacer size="m" />
        <EuiTabbedContent
          tabs={controlledTabs}
          selectedTab={selectedTab}
          onTabClick={(tab) => setSelectedTab(tab)}
        />
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Basic: Story = {
  args: { expand: false, size: 'm' },
  argTypes: {
    expand: { control: 'boolean' },
    size: { control: 'select', options: SIZES },
  },
  render: ({ expand, size }: EuiTabbedContentProps) => (
    <EuiTabbedContent
      expand={expand}
      size={size}
      tabs={[
        {
          id: 'cobalt',
          name: 'Cobalt',
          content: <EuiText>Cobalt content</EuiText>,
        },
        {
          id: 'dextrose',
          name: 'Dextrose',
          content: <EuiText>Dextrose content</EuiText>,
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const TabOptions: Story = {
  render: (_args: EuiTabbedContentProps) => (
    <EuiTabbedContent
      tabs={[
        {
          id: 'cobalt',
          name: 'Cobalt',
          prepend: <EuiIcon type="tag" aria-hidden="true" />,
          content: (
            <>
              <EuiSpacer />
              <EuiText>Cobalt content</EuiText>
            </>
          ),
        },
        {
          id: 'dextrose',
          name: 'Dextrose',
          append: <EuiNotificationBadge>3</EuiNotificationBadge>,
          content: (
            <>
              <EuiSpacer />
              <EuiText>Dextrose content</EuiText>
            </>
          ),
        },
        {
          id: 'hydrogen',
          name: 'Hydrogen',
          disabled: true,
          content: <EuiText>Hydrogen content</EuiText>,
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const InitialSelectedTab: Story = {
  render: (_args: EuiTabbedContentProps) => {
    const tabs = [
      {
        id: 'cobalt',
        name: 'Cobalt',
        content: <EuiText>Cobalt content</EuiText>,
      },
      {
        id: 'dextrose',
        name: 'Dextrose',
        content: <EuiText>Dextrose content</EuiText>,
      },
    ];

    return <EuiTabbedContent initialSelectedTab={tabs[1]} tabs={tabs} />;
  },
  parameters: { vrt: { skip: true } },
};
