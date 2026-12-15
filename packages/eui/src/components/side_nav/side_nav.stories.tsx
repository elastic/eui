/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../.storybook/utils';

import { EuiIcon } from '../icon';
import { EuiText } from '../text';

import { EuiSideNav, EuiSideNavProps } from './side_nav';

const meta: Meta<EuiSideNavProps> = {
  title: 'Navigation/EuiSideNav',
  component: EuiSideNav,
  args: {
    // Component defaults
    mobileBreakpoints: ['xs', 's'],
    items: [],
    isOpenOnMobile: false,
  },
  decorators: [
    (Story, { args }) => (
      <div style={{ width: 248 }}>
        {/* The side nav is visually easier to see with the width set */}
        <Story {...args} />
      </div>
    ),
  ],
};
disableStorybookControls(meta, ['children']);
enableFunctionToggleControls(meta, ['toggleOpenOnMobile']);

export default meta;
type Story = StoryObj<EuiSideNavProps>;

const sharedSideNavItems = [
  {
    name: 'Root item with carets',
    id: 'root_1',
    items: [
      {
        name: 'Trunk 1',
        id: 'trunk_1',
        items: [
          {
            name: 'Emphasized branch',
            id: 'emphasized_branch',
            icon: <EuiIcon type="faceHappy" aria-hidden={true} />,
            emphasize: true,
            items: [
              {
                name: 'Yet another branch',
                id: 'branch_1',
                onClick: () => {},
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Root item without carets',
    id: 'root_2',
    items: [
      {
        name: 'Trunk 2',
        id: 'trunk_2',
        onClick: () => {}, // Causes the caret to not render
        items: [
          {
            name: 'Branch 2',
            id: 'branch_2',
            onClick: () => {},
            items: [
              {
                name: 'All parents are open because this branch is selected',
                id: 'selected_branch',
                onClick: () => {},
                isSelected: true,
                truncate: false,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Root item with forced open children',
    id: 'root_3',
    items: [
      {
        name: 'Trunk 3',
        id: 'trunk_3',
        onClick: () => {},
        forceOpen: true,
        items: [
          {
            name: 'Disabled branch',
            id: 'disabled_branch',
            href: '#',
            disabled: true,
            icon: <EuiIcon type="faceSad" aria-hidden={true} />,
          },
        ],
      },
    ],
  },
  {
    name: 'Root item with icon and truncation',
    icon: <EuiIcon type="logoElastic" aria-hidden={true} />,
    id: 'root_4',
    items: [
      {
        name: 'Very very long text, truncated by default',
        id: 'truncated',
      },
      {
        name: 'Very very long text, truncate set to false',
        id: 'truncateFalse',
        truncate: false,
      },
    ],
  },
];

export const Playground: Story = {
  args: {
    heading: 'Elastic',
    headingProps: { size: 'xs', element: 'h2', screenReaderOnly: false },
    items: sharedSideNavItems,
    mobileTitle: 'Mobile navigation header',
  },
};

export const MobileSideNav: Story = {
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    controls: {
      include: [
        'isOpenOnMobile',
        'mobileBreakpoints',
        'mobileTitle',
        'toggleOpenOnMobile',
        'headingProps',
      ],
    },
  },
  args: {
    isOpenOnMobile: true,
    items: sharedSideNavItems,
    mobileTitle: 'Toggle isOpenOnMobile in the controls panel',
    headingProps: { size: 'xxs' },
  },
};

export const RenderItem: Story = {
  parameters: {
    controls: { include: ['items', 'renderItem'] },
  },
  args: {
    renderItem: ({ children, ...rest }) => (
      <EuiText color="accent">
        <button {...rest}>{children}</button>
      </EuiText>
    ),
    items: [
      {
        name: 'Kibana',
        id: 'kibana',
        icon: <EuiIcon size="m" type="logoKibana" aria-hidden={true} />,
        items: [
          {
            name: 'Observability',
            id: 'observability',
            items: [
              {
                name: 'Test',
                id: 'test',
              },
            ],
          },
        ],
      },
      {
        name: 'Security',
        id: 'security',
        icon: <EuiIcon size="m" type="logoSecurity" aria-hidden={true} />,
        renderItem: ({ children }) => (
          <EuiText color="success">{children}</EuiText>
        ),
      },
    ],
  },
};

export const Basic: Story = {
  args: { heading: 'Elastic' },
  argTypes: { heading: { control: 'text' } },
  render: function Render({ heading }: EuiSideNavProps) {
    const [isOpenOnMobile, setIsOpenOnMobile] = useState(false);

    return (
      <EuiSideNav
        heading={heading}
        isOpenOnMobile={isOpenOnMobile}
        items={[
          { id: 'dashboards', name: 'Dashboards', href: '#', isSelected: true },
          {
            id: 'data',
            name: 'Data',
            items: [
              { id: 'indices', name: 'Indices', onClick: () => {} },
              { id: 'pipelines', name: 'Pipelines', onClick: () => {} },
            ],
          },
        ]}
        toggleOpenOnMobile={() => setIsOpenOnMobile(!isOpenOnMobile)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithEmphasis: Story = {
  render: function Render(_args: EuiSideNavProps) {
    const [isOpenOnMobile, setIsOpenOnMobile] = useState(true);

    return (
      <EuiSideNav
        heading="Elastic"
        isOpenOnMobile={isOpenOnMobile}
        items={[
          { id: 'dashboards', name: 'Dashboards', href: '#' },
          {
            id: 'objects',
            name: 'Saved objects',
            emphasize: true,
            items: [
              { id: 'sales', name: 'Sales', href: '#', isSelected: true },
              { id: 'operations', name: 'Operations', href: '#' },
            ],
          },
        ]}
        style={{ width: 192, overflow: 'hidden' }}
        toggleOpenOnMobile={() => setIsOpenOnMobile(!isOpenOnMobile)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ScreenReaderOnlyHeading: Story = {
  render: (_args: EuiSideNavProps) => (
    <EuiSideNav
      heading="Elastic navigation"
      headingProps={{ screenReaderOnly: true }}
      items={[
        { id: 'dashboards', name: 'Dashboards', href: '#' },
        { id: 'alerts', name: 'Alerts', href: '#' },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const MobileMenu: Story = {
  render: function Render(_args: EuiSideNavProps) {
    const [isOpenOnMobile, setIsOpenOnMobile] = useState(false);

    return (
      <EuiSideNav
        heading="Elastic"
        isOpenOnMobile={isOpenOnMobile}
        items={[
          { id: 'dashboards', name: 'Dashboards', href: '#' },
          { id: 'alerts', name: 'Alerts', href: '#' },
        ]}
        mobileBreakpoints={['xs', 's', 'm', 'l', 'xl']}
        toggleOpenOnMobile={() => setIsOpenOnMobile(!isOpenOnMobile)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Complex: Story = {
  render: function Render(_args: EuiSideNavProps) {
    const [isOpenOnMobile, setIsOpenOnMobile] = useState(false);

    return (
      <EuiSideNav
        heading="Elastic"
        isOpenOnMobile={isOpenOnMobile}
        items={[
          {
            id: 'observability',
            name: 'Observability',
            items: [
              { id: 'logs', name: 'Logs', href: '#' },
              {
                id: 'apm',
                name: 'APM',
                items: [
                  { id: 'services', name: 'Services', href: '#' },
                  {
                    id: 'traces',
                    name: 'Traces',
                    href: '#',
                    isSelected: true,
                  },
                ],
              },
            ],
          },
          {
            id: 'security',
            name: 'Security',
            items: [
              { id: 'alerts', name: 'Alerts', href: '#' },
              { id: 'cases', name: 'Cases', href: '#' },
            ],
          },
        ]}
        toggleOpenOnMobile={() => setIsOpenOnMobile(!isOpenOnMobile)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ForceOpen: Story = {
  render: function Render(_args: EuiSideNavProps) {
    const [isOpenOnMobile, setIsOpenOnMobile] = useState(false);

    return (
      <EuiSideNav
        heading="Elastic"
        isOpenOnMobile={isOpenOnMobile}
        items={[
          {
            id: 'data',
            name: 'Data',
            items: [
              {
                id: 'indices',
                name: 'Indices',
                forceOpen: true,
                items: [
                  { id: 'logs', name: 'Logs', href: '#' },
                  { id: 'metrics', name: 'Metrics', href: '#' },
                ],
              },
              {
                id: 'pipelines',
                name: 'Pipelines',
                items: [{ id: 'ingest', name: 'Ingest', href: '#' }],
              },
            ],
          },
        ]}
        toggleOpenOnMobile={() => setIsOpenOnMobile(!isOpenOnMobile)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
