/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import illustration from './images/illustration.svg';
import { EuiButton, EuiButtonEmpty } from '../button';
import { EuiTitle } from '../title';
import { EuiLink } from '../link';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiImage } from '../image';
import { EuiPageTemplate } from '../page_template';
import { EuiLoadingChart, EuiLoadingLogo } from '../loading';

import { EuiEmptyPrompt, EuiEmptyPromptProps } from './empty_prompt';

const meta: Meta<EuiEmptyPromptProps> = {
  title: 'Display/EuiEmptyPrompt',
  component: EuiEmptyPrompt,
  args: {
    // Component defaults
    titleSize: 'm',
    paddingSize: 'l',
    // Default is actually 'transparent'; plain + bordered is easier to review in Storybook
    color: 'plain',
    layout: 'vertical',
    hasShadow: false,
  },
};

export default meta;
type Story = StoryObj<EuiEmptyPromptProps>;

export const Playground: Story = {
  args: {
    title: <h2>Start adding cases</h2>,
    iconType: 'logoSecurity',
    body: 'Add a new case or change your filter settings.', // Should be wrapped in a `<p>` in production usage, but using a string makes this easier to edit in Storybook controls
    actions: [
      <EuiButton color="primary" fill>
        Upgrade
      </EuiButton>,
      <EuiButtonEmpty color="primary">Start a trial</EuiButtonEmpty>,
    ],
    footer: (
      <>
        <EuiTitle size="xxs">
          <h3>Want to learn more?</h3>
        </EuiTitle>
        <EuiLink href="#" target="_blank">
          Read the docs
        </EuiLink>
      </>
    ),
  },
};

export const PageTemplate: Story = {
  render: ({ ...args }) => (
    <EuiPageTemplate minHeight="0">
      <EuiPageTemplate.EmptyPrompt {...args} />
    </EuiPageTemplate>
  ),
  args: {
    title: <h2>Create your first visualization</h2>,
    layout: 'horizontal',
    icon: <EuiImage size="fullWidth" src={illustration} alt="" />,
    body: (
      <>
        <p>
          There are no visualizations to display. This tool allows you to create
          a wide range of charts, graphs, maps, and other graphics.
        </p>
        <p>
          The visualizations you create can be easily shared with your peers.
        </p>
      </>
    ),
    actions: (
      <EuiButton color="primary" fill>
        Create visualization
      </EuiButton>
    ),
    footer: (
      <>
        <EuiTitle size="xxs">
          <span>Want to learn more?</span>
        </EuiTitle>{' '}
        <EuiLink href="#" target="_blank">
          Read the docs
        </EuiLink>
      </>
    ),
  },
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: Playground.args,
};

export const HighContrastTransparent: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    ...Playground.args,
    color: 'transparent',
  },
};

export const InsidePageTemplate: Story = {
  render: function Render(_args: EuiEmptyPromptProps) {
    return (
      <EuiPageTemplate minHeight="0">
        <EuiPageTemplate.EmptyPrompt
          title={<h2>Create your first visualization</h2>}
          iconType="visualizeApp"
          body={
            <p>
              There are no visualizations to display. Create one to start
              sharing charts with your team.
            </p>
          }
          actions={
            <EuiButton color="primary" fill>
              Create visualization
            </EuiButton>
          }
        />
      </EuiPageTemplate>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Basic: Story = {
  args: { color: 'plain', layout: 'vertical' },
  argTypes: {
    color: {
      control: 'select',
      options: ['transparent', 'plain', 'subdued', 'danger'],
    },
    layout: { control: 'select', options: ['vertical', 'horizontal'] },
  },
  render: ({ color, layout }: EuiEmptyPromptProps) => (
    <EuiEmptyPrompt
      actions={
        <EuiButton color="primary" fill>
          Add a case
        </EuiButton>
      }
      body={<p>Add a new case or change your filter settings.</p>}
      color={color}
      footer={
        <>
          <EuiTitle size="xxs">
            <h3>Want to learn more?</h3>
          </EuiTitle>
          <EuiLink href="#" target="_blank">
            Read the docs
          </EuiLink>
        </>
      }
      iconType="logoSecurity"
      layout={layout}
      title={<h2>Start adding cases</h2>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const MultipleActions: Story = {
  args: {
    title: <h2>Create your first case</h2>,
    actions: [
      <EuiButton color="primary" fill>
        Add a case
      </EuiButton>,
      <EuiButtonEmpty color="primary">Import cases</EuiButtonEmpty>,
    ],
  },
  parameters: { vrt: { skip: true } },
};

export const WithIllustration: Story = {
  args: {
    title: <h2>No visualizations yet</h2>,
    icon: <EuiImage size="m" src={illustration} alt="" />,
    body: <p>Create a visualization to share charts with your team.</p>,
  },
  parameters: { vrt: { skip: true } },
};

export const TitleAndIconStyle: Story = {
  args: {
    title: <h2>Elasticsearch</h2>,
    titleSize: 's',
    iconType: 'logoElasticsearch',
    iconColor: 'default',
  },
  argTypes: {
    titleSize: {
      control: 'select',
      options: ['xxxs', 'xxs', 'xs', 's', 'm', 'l'],
    },
  },
  parameters: { vrt: { skip: true } },
};

export const PanelOptions: Story = {
  args: {
    title: <h2>No results found</h2>,
    body: <p>Try changing your filter settings.</p>,
    color: 'subdued',
    hasBorder: true,
    paddingSize: 's',
  },
  argTypes: {
    color: {
      control: 'select',
      options: ['transparent', 'plain', 'subdued', 'danger'],
    },
    hasBorder: { control: 'boolean' },
    paddingSize: {
      control: 'select',
      options: ['none', 'xs', 's', 'm', 'l', 'xl'],
    },
  },
  parameters: { vrt: { skip: true } },
};

export const Loading: Story = {
  args: {
    title: <h2>Loading cases</h2>,
    icon: <EuiLoadingLogo logo="logoSecurity" size="xl" />,
  },
  parameters: { vrt: { skip: true } },
};

export const ErrorState: Story = {
  args: {
    title: <h2>Unable to load cases</h2>,
    iconType: 'warning',
    color: 'danger',
    body: <p>There was an error loading the cases. Contact your admin.</p>,
  },
  parameters: { vrt: { skip: true } },
};

export const Horizontal: Story = {
  args: {
    title: <h2>Create your first visualization</h2>,
    layout: 'horizontal',
    icon: <EuiImage size="fullWidth" src={illustration} alt="" />,
    body: (
      <>
        <p>
          There are no visualizations to display. This tool allows you to create
          a wide range of charts, graphs, maps, and other graphics.
        </p>
        <p>
          The visualizations you create can be easily shared with your peers.
        </p>
      </>
    ),
    actions: (
      <EuiButton color="primary" fill>
        Create visualization
      </EuiButton>
    ),
  },
  parameters: { vrt: { skip: true } },
};

const EMPTY_STATES = {
  firstTimeUse: {
    iconType: 'logoSecurity',
    title: <h2>Start adding cases</h2>,
    body: <p>Add a new case or change your filter settings.</p>,
    actions: (
      <EuiButton color="primary" fill>
        Add a case
      </EuiButton>
    ),
  },
  noPrivileges: {
    iconType: 'lock',
    title: <h2>Contact your administrator for access</h2>,
    body: (
      <p>
        To view cases in this space, you need additional privileges. For more
        information, contact your administrator.
      </p>
    ),
    actions: (
      <EuiButton color="primary" fill>
        Request access
      </EuiButton>
    ),
  },
  noResults: {
    iconType: 'search',
    title: <h2>No results match your search criteria</h2>,
    body: <p>Try a different search or adjust your filters.</p>,
    actions: <EuiButton color="primary">Clear filters</EuiButton>,
  },
  errorLoadingData: {
    color: 'danger',
    iconType: 'warning',
    title: <h2>Unable to load cases</h2>,
    body: (
      <p>
        There was an error retrieving the cases. Contact your administrator for
        help.
      </p>
    ),
  },
  errorPage: {
    color: 'subdued',
    iconType: 'warning',
    title: <h2>Page not found</h2>,
    body: <p>The page you are looking for does not exist or was moved.</p>,
    actions: [
      <EuiButton color="primary" fill key="home">
        Go home
      </EuiButton>,
      <EuiButtonEmpty key="back">Go back</EuiButtonEmpty>,
    ],
  },
  licenseUpgrade: {
    iconType: 'logoSecurity',
    title: <h2>Upgrade your license</h2>,
    body: <p>Your license does not include this feature.</p>,
    actions: [
      <EuiButton color="primary" fill key="upgrade">
        Upgrade license
      </EuiButton>,
      <EuiButtonEmpty key="trial">Start a trial</EuiButtonEmpty>,
    ],
  },
  loading: {
    icon: <EuiLoadingChart size="xl" />,
    title: <h2>Loading cases</h2>,
  },
} satisfies Record<string, EuiEmptyPromptProps>;

type EmptyStateArgs = EuiEmptyPromptProps & {
  type: keyof typeof EMPTY_STATES;
};

export const EmptyStates: StoryObj<EmptyStateArgs> = {
  args: { type: 'firstTimeUse' },
  argTypes: {
    type: {
      control: 'select',
      options: Object.keys(EMPTY_STATES),
      description: 'The kind of empty state to show.',
    },
  },
  render: ({ type }: EmptyStateArgs) => (
    <EuiEmptyPrompt {...EMPTY_STATES[type]} />
  ),
  parameters: { vrt: { skip: true } },
};

export const ShortTextVertical: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiEmptyPrompt
      actions={
        <EuiButton color="primary" fill>
          Add a case
        </EuiButton>
      }
      body={<p>Add a new case or change your filter settings.</p>}
      iconType="logoSecurity"
      title={<h2>Start adding cases</h2>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const LongTextHorizontal: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiEmptyPrompt
      actions={
        <EuiButton color="primary" fill>
          Create visualization
        </EuiButton>
      }
      body={
        <>
          <p>
            There are no visualizations to display. This tool allows you to
            create a wide range of charts, graphs, maps, and other graphics.
          </p>
          <p>
            The visualizations you create can be easily shared with your peers.
          </p>
        </>
      }
      icon={<EuiImage alt="" size="fullWidth" src={illustration} />}
      layout="horizontal"
      title={<h2>Create your first visualization</h2>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const IllustrationHorizontal: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiEmptyPrompt
      actions={
        <EuiButton color="primary" fill>
          Create dashboard
        </EuiButton>
      }
      body={
        <p>
          Dashboards bring your visualizations together in one place, so your
          team can monitor the data that matters to them.
        </p>
      }
      icon={<EuiImage alt="" size="fullWidth" src={illustration} />}
      layout="horizontal"
      title={<h2>Build your first dashboard</h2>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const UnrelatedIcon: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiEmptyPrompt
      actions={
        <EuiButton color="primary" fill>
          Add a case
        </EuiButton>
      }
      body={<p>Add a new case or change your filter settings.</p>}
      iconType="cross"
      title={<h2>Start adding cases</h2>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const LearnMoreAfterBody: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiEmptyPrompt
      body={
        <p>
          There are no alerts to show. Alerts appear here when a rule fires.{' '}
          <EuiLink href="#" target="_blank">
            Learn more
          </EuiLink>
        </p>
      }
      iconType="bell"
      title={<h2>No alerts</h2>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const LearnMoreInFooter: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiEmptyPrompt
      actions={
        <EuiButton color="primary" fill>
          Create rule
        </EuiButton>
      }
      body={<p>Create a rule to get notified when something happens.</p>}
      footer={
        <EuiLink href="#" target="_blank">
          Learn more
        </EuiLink>
      }
      iconType="bell"
      title={<h2>Create your first rule</h2>}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const MultipleEmptyStatesSecondary: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiFlexGroup>
      {['Cases', 'Rules', 'Dashboards'].map((name) => (
        <EuiFlexItem key={name}>
          <EuiEmptyPrompt
            actions={<EuiButton>Add {name.toLowerCase()}</EuiButton>}
            body={<p>Nothing here yet.</p>}
            hasBorder
            title={<h3>No {name.toLowerCase()}</h3>}
            titleSize="xs"
          />
        </EuiFlexItem>
      ))}
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const MixedEmptyStates: Story = {
  render: (_args: EuiEmptyPromptProps) => (
    <EuiFlexGroup>
      <EuiFlexItem>
        <EuiEmptyPrompt
          actions={<EuiButton>Add cases</EuiButton>}
          body={<p>Nothing here yet.</p>}
          hasBorder
          title={<h3>No cases</h3>}
          titleSize="xs"
        />
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiEmptyPrompt
          actions={
            <EuiButton color="primary" fill>
              Add rules
            </EuiButton>
          }
          body={<p>Nothing here yet.</p>}
          hasBorder
          iconType="bell"
          title={<h3>No rules</h3>}
          titleSize="xs"
        />
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiEmptyPrompt
          actions={
            <EuiButton color="primary" fill>
              Add dashboards
            </EuiButton>
          }
          body={<p>Nothing here yet.</p>}
          hasBorder
          iconType="dashboardApp"
          title={<h3>No dashboards</h3>}
          titleSize="xs"
        />
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};
