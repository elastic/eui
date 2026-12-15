/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { enableFunctionToggleControls } from '../../../.storybook/utils';
import { useEuiTheme } from '../../services/theme/hooks';
import { EuiButton } from '../button';
import { EuiBanner, EuiBannerProps } from './banner';

const title = 'Banner title';
const text =
  'Envision a realm where your dreams manifest like a breathtaking mural. Each stroke of the brush symbolizes a hope yearning to be fulfilled, creating a tapestry of aspirations that come to life.';

const actionProps = {
  primary: {
    children: 'Primary action',
    onClick: action('primary onClick'),
  },
  secondary: {
    children: 'Secondary action',
    onClick: action('secondary onClick'),
  },
};

const Illustration = ({ size }: { size: EuiBannerProps['size'] }) => {
  const { euiTheme } = useEuiTheme();
  const length = size === 's' ? 32 : 80;

  return (
    <svg
      width={length}
      height={length}
      viewBox={`0 0 ${length} ${length}`}
      aria-hidden="true"
      css={{ border: euiTheme.border.thin }}
    >
      <rect
        width="100%"
        height="100%"
        fill={euiTheme.colors.backgroundBaseDisabled}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={size === 's' ? 8 : 14}
        fill={euiTheme.colors.textSubdued}
      >
        {`${length} × ${length}`}
      </text>
    </svg>
  );
};

const buildBannerProps = (args: EuiBannerProps): EuiBannerProps => {
  const { onDismiss, size, ...rest } = args;
  return {
    ...rest,
    size,
    media: size === 's' ? <Illustration size="s" /> : <Illustration size="m" />,
    onDismiss: onDismiss ? action('onDismiss') : undefined,
  };
};

const meta: Meta<EuiBannerProps> = {
  title: 'Display/EuiBanner',
  component: EuiBanner,
  argTypes: {},
  args: {
    // Component defaults
    headingElement: 'h2',
    size: 'm',
    color: 'highlighted',
  },
  render: (args) => <EuiBanner {...buildBannerProps(args)} />,
};
enableFunctionToggleControls(meta, ['onDismiss']);

export default meta;
type Story = StoryObj<EuiBannerProps>;

export const Playground: Story = {
  args: {
    title,
    text,
  },
};

export const WithActions: Story = {
  args: {
    title,
    text,
    actionProps,
  },
};

export const FilledPrimaryAction: Story = {
  args: {
    title,
    text,
    actionProps: {
      primary: {
        children: 'Primary action',
        fill: true,
      },
    },
  },
};

const ContainerSizesRender = (args: EuiBannerProps) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    {[360, 500, 1000, 1400].map((width) => (
      <div key={width}>
        <div style={{ fontSize: 12, marginBottom: 4 }}>{width}px</div>
        <div style={{ width }}>
          <EuiBanner {...buildBannerProps(args)} />
        </div>
      </div>
    ))}
  </div>
);

export const ContainerSizes: Story = {
  args: {
    title,
    text,
    actionProps,
  },
  render: (args) => <ContainerSizesRender {...args} />,
};

export const WithChildren: Story = {
  args: {
    title,
    text,
    children: (
      <div>
        <i>Additional content</i>
      </div>
    ),
  },
};

/* Vrt-only */

export const KitchenSinkCustomChildren: Story = {
  tags: ['vrt-only'],
  args: {
    title,
    text,
    children: (
      <div>
        <i>Additional content</i>
      </div>
    ),
    actionProps: {
      primary: {
        children: 'Primary action',
        onClick: action('primary onClick'),
      },
      secondary: {
        children: 'Secondary action',
        onClick: action('secondary onClick'),
      },
    },
  },
  render: (_args) => {
    return (
      <>
        <EuiBanner {..._args} actionProps={{}} />
        <br />
        <EuiBanner {..._args} />
        <br />
        <EuiBanner {..._args} actionProps={{}} text="" />
        <br />
        <EuiBanner {..._args} text="" />
      </>
    );
  },
};

export const Basic: Story = {
  args: { color: 'highlighted', size: 'm' },
  argTypes: {
    color: { control: 'select', options: ['highlighted', 'plain'] },
    size: { control: 'select', options: ['s', 'm'] },
  },
  render: ({ color, size }: EuiBannerProps) => (
    <EuiBanner
      actionProps={{
        primary: { children: 'Get started', onClick: () => {} },
        secondary: { children: 'Learn more', onClick: () => {} },
      }}
      color={color}
      media={<img src="https://placehold.co/80x80" alt="" aria-hidden="true" />}
      size={size}
      text="Get more done with the latest improvements to your workspace."
      title="Introducing a new feature"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const ActionButtons: Story = {
  render: (_args: EuiBannerProps) => (
    <EuiBanner
      actionProps={{
        primary: { children: 'Get started', fill: true, onClick: () => {} },
        secondary: { children: 'Learn more', onClick: () => {} },
      }}
      media={<img src="https://placehold.co/80x80" alt="" aria-hidden="true" />}
      text="Get more done with the latest improvements to your workspace."
      title="Introducing a new feature"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Dismissible: Story = {
  render: function Render(_args: EuiBannerProps) {
    const [isShown, setIsShown] = useState(true);

    return isShown ? (
      <EuiBanner
        media={
          <img src="https://placehold.co/80x80" alt="" aria-hidden="true" />
        }
        onDismiss={() => setIsShown(false)}
        text="Get more done with the latest improvements to your workspace."
        title="Introducing a new feature"
      />
    ) : (
      <EuiButton onClick={() => setIsShown(true)}>Show banner</EuiButton>
    );
  },
  parameters: { vrt: { skip: true } },
};
