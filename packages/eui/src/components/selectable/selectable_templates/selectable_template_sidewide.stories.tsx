/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { VRT_SELECTORS } from '../../../../.storybook/vrt';

import { EuiButton } from '../../button';
import { EuiText } from '../../text';
import {
  EuiSelectableTemplateSitewide,
  EuiSelectableTemplateSitewideProps,
} from './selectable_template_sitewide';
import type { EuiSelectableTemplateSitewideOption } from './selectable_template_sitewide_option';

const options: EuiSelectableTemplateSitewideOption[] = [
  {
    label: 'Welcome dashboards',
    icon: { type: 'logoKibana' },
    meta: [
      {
        text: 'Dashboard',
        type: 'application',
        highlightSearchString: true,
      },
    ],
    url: 'welcome-dashboards',
  },
  {
    label: 'SIEM',
    icon: { type: 'logoSecurity' },
    meta: [
      {
        text: 'personal-databoard',
        type: 'deployment',
      },
    ],
    space: 'Hello World',
  },
  {
    label: 'Dev tools',
    url: 'dev-tools-console',
    icon: { type: 'wrench' },
    meta: [
      {
        text: 'Management application',
        type: 'application',
      },
    ],
  },
  {
    label: 'My support tickets',
    icon: { type: 'help' },
    meta: [
      {
        text: 'Support',
        type: 'platform',
      },
    ],
  },
];

const meta: Meta<EuiSelectableTemplateSitewideProps> = {
  title: 'Templates/EuiSelectableTemplateSitewide',
  component: EuiSelectableTemplateSitewide,
  argTypes: {
    popoverButton: {
      control: 'boolean',
      mapping: {
        true: <EuiButton>Toggle popover</EuiButton>,
        false: undefined,
      },
    },
    popoverTitle: {
      control: 'boolean',
      mapping: {
        true: <span>I am a Title</span>,
        false: undefined,
      },
    },
    popoverFooter: {
      control: 'boolean',
      mapping: {
        true: <span>I am a Footer</span>,
        false: undefined,
      },
    },
  },
  args: {
    colorModes: {
      search: 'default',
      popover: 'default',
    },
  },
};

export default meta;
type Story = StoryObj<EuiSelectableTemplateSitewideProps>;

export const Playground: Story = {
  args: {
    options,
    // set up for easier testing/QA
    // @ts-ignore - using testing control types
    popoverButton: false,
    popoverTitle: false,
    popoverFooter: false,
    popoverButtonBreakpoints: ['xs', 's', 'm', 'l', 'xl'],
  },
};

export const Scrollable: Story = {
  parameters: {
    // the options is rendered in an options portal
    vrt: { selector: VRT_SELECTORS.portal },
  },
  args: {
    options: [...options, ...options],
    // set up for easier testing/QA
    // @ts-ignore - using testing control types
    popoverButton: false,
    popoverTitle: false,
    popoverFooter: false,
    popoverButtonBreakpoints: ['xs', 's', 'm', 'l', 'xl'],
    popoverProps: { isOpen: true },
  },
};

export const VRT: Story = {
  tags: ['vrt-only'],
  args: {
    options,
    popoverProps: { isOpen: true },
  },
  parameters: {
    // the options is rendered in an options portal
    vrt: { selector: VRT_SELECTORS.portal },
  },
};

export const Basic: Story = {
  render: (_args: EuiSelectableTemplateSitewideProps) => (
    <EuiSelectableTemplateSitewide
      options={[
        {
          label: 'Welcome dashboards',
          icon: { type: 'logoKibana' },
          meta: [
            {
              text: 'Dashboard',
              type: 'application',
              highlightSearchString: true,
            },
          ],
        },
        {
          label: 'Dev tools',
          meta: [
            {
              text: 'Management application',
              type: 'application',
            },
          ],
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithPopoverButton: Story = {
  render: (_args: EuiSelectableTemplateSitewideProps) => (
    <EuiSelectableTemplateSitewide
      options={[
        {
          label: 'Welcome dashboards',
          icon: { type: 'logoKibana' },
          meta: [
            {
              text: 'Dashboard',
              type: 'application',
              highlightSearchString: true,
            },
          ],
        },
        {
          label: 'Dev tools',
          meta: [
            {
              text: 'Management application',
              type: 'application',
            },
          ],
        },
      ]}
      popoverButton={<EuiButton>Search</EuiButton>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithPopoverTitleAndFooter: Story = {
  render: (_args: EuiSelectableTemplateSitewideProps) => (
    <EuiSelectableTemplateSitewide
      options={[
        { label: 'Welcome dashboards', icon: { type: 'logoKibana' } },
        { label: 'Dev tools', icon: { type: 'wrench' } },
      ]}
      popoverFooter={<EuiText size="xs">Press Enter to open</EuiText>}
      popoverProps={{ isOpen: true, panelStyle: { inlineSize: 400 } }}
      popoverTitle={<EuiText size="s">Recent searches</EuiText>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithSelection: Story = {
  render: function Render(_args: EuiSelectableTemplateSitewideProps) {
    const [options, setOptions] = useState<
      EuiSelectableTemplateSitewideOption[]
    >([
      { label: 'Welcome dashboards', icon: { type: 'logoKibana' } },
      { label: 'Dev tools', icon: { type: 'wrench' } },
    ]);

    return (
      <EuiSelectableTemplateSitewide
        onChange={(newOptions) => setOptions(newOptions)}
        options={options}
        popoverProps={{ isOpen: true }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithColorModes: Story = {
  render: (_args: EuiSelectableTemplateSitewideProps) => (
    <EuiSelectableTemplateSitewide
      colorModes={{ search: 'default', popover: 'inverse' }}
      options={[
        { label: 'Welcome dashboards', icon: { type: 'logoKibana' } },
        { label: 'Dev tools', icon: { type: 'wrench' } },
      ]}
      popoverProps={{ isOpen: true }}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithRichOptions: Story = {
  render: (_args: EuiSelectableTemplateSitewideProps) => (
    <EuiSelectableTemplateSitewide
      options={[
        {
          label: 'Dashboard',
          icon: { type: 'logoKibana' },
          meta: [{ text: 'Application', type: 'application' }],
        },
        {
          label: 'Sales overview',
          avatar: { name: 'Marketing' },
          meta: [
            { text: 'Dashboard', type: 'application' },
            { text: 'Production', type: 'deployment' },
            { text: 'Last viewed yesterday' },
          ],
        },
      ]}
      popoverProps={{ isOpen: true }}
    />
  ),
  parameters: { vrt: { skip: true } },
};
