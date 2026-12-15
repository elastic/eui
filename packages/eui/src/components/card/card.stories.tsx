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

import { BACKGROUND_COLORS } from '../../global_styling';
import { EuiIcon } from '../icon';

import { EuiCard, EuiCardProps } from './card';
import { EuiButton, EuiButtonEmpty } from '../button';
import { EuiFlexGrid, EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiText } from '../text';

const meta: Meta<EuiCardProps> = {
  title: 'Display/EuiCard',
  component: EuiCard,
  argTypes: {
    display: { options: [undefined, ...BACKGROUND_COLORS] },
    image: { control: 'text' },
  },
  args: {
    // Component defaults
    hasBorder: false,
    paddingSize: 'm',
    textAlign: 'center',
    titleElement: 'p',
    titleSize: 's',
  },
};

export default meta;
type Story = StoryObj<EuiCardProps>;

export const Playground: Story = {
  argTypes: {
    // For quicker/easier testing
    onClick: { control: 'boolean' },
    selectable: { control: 'boolean' },
    icon: { control: 'boolean' },
  },
  args: {
    title: 'Card title',
    description: 'Card description',
    footer: '',
  },
  render: function Render({
    icon,
    selectable,
    onClick,
    ...args
  }: EuiCardProps) {
    const [isSelected, setIsSelected] = useState(false);
    const selectableOnClick = () => setIsSelected((isSelected) => !isSelected);

    return (
      <EuiCard
        onClick={onClick ? action('onClick') : undefined}
        icon={
          icon ? (
            <EuiIcon type="logoElastic" size="xxl" aria-hidden={true} />
          ) : undefined
        }
        selectable={
          selectable ? { onClick: selectableOnClick, isSelected } : undefined
        }
        {...args}
      />
    );
  },
};

export const Basic: Story = {
  args: { hasBorder: false, paddingSize: 'm' },
  argTypes: {
    hasBorder: { control: 'boolean' },
    paddingSize: { control: 'select', options: ['none', 's', 'm', 'l'] },
  },
  render: ({ hasBorder, paddingSize }: EuiCardProps) => (
    <EuiCard
      description="Example of a card's description. Stick to one or two sentences."
      hasBorder={hasBorder}
      icon={<EuiIcon size="xxl" type="logoElastic" aria-hidden={true} />}
      onClick={() => {}}
      paddingSize={paddingSize}
      title="Elastic"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithImages: Story = {
  render: function Render() {
    return (
      <EuiFlexGroup gutterSize="l">
        <EuiFlexItem>
          <EuiCard
            textAlign="left"
            image="https://picsum.photos/400/200"
            title="Elastic in Water"
            description="Example of a card's description. Stick to one or two sentences."
          />
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiCard
            textAlign="left"
            image={
              <div>
                <img src="https://picsum.photos/id/13/400/200" alt="Nature" />
              </div>
            }
            title="Elastic in Nature"
            description="Example of a card's description. Stick to one or two sentences."
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Selectable: Story = {
  render: function Render() {
    const [selectedId, setSelectedId] = useState('sketch');

    const cards = [
      { id: 'sketch', title: 'Sketch', icon: 'logoSketch' },
      { id: 'google', title: 'Google', icon: 'logoGCP' },
    ];

    return (
      <EuiFlexGroup gutterSize="l">
        {cards.map(({ id, title, icon }) => (
          <EuiFlexItem key={id}>
            <EuiCard
              icon={<EuiIcon size="xxl" type={icon} aria-hidden={true} />}
              title={title}
              description="Example of a short card description."
              footer={
                <EuiButtonEmpty
                  iconType="info"
                  size="xs"
                  onClick={(e: React.MouseEvent) => e.stopPropagation()}
                  aria-label={`See more details about ${title}`}
                >
                  More details
                </EuiButtonEmpty>
              }
              selectable={{
                onClick: () => setSelectedId(id),
                isSelected: selectedId === id,
              }}
            />
          </EuiFlexItem>
        ))}
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DisplayVariants: Story = {
  render: function Render() {
    return (
      <EuiFlexGrid columns={2}>
        <EuiFlexItem>
          <EuiCard
            layout="horizontal"
            icon={<EuiIcon size="xl" type="logoLogging" aria-hidden={true} />}
            onClick={() => {}}
            title="Plain"
            display="plain"
            description="This one still has a solid background color."
          />
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiCard
            icon={<EuiIcon size="xl" type="logoLogging" aria-hidden={true} />}
            title="Subdued"
            display="subdued"
            description="This one has a subdued background color."
            onClick={() => {}}
          />
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiCard
            layout="horizontal"
            icon={<EuiIcon size="xl" type="logoLogging" aria-hidden={true} />}
            title="Transparent"
            display="transparent"
            description="This one doesn't have a background color anymore."
            onClick={() => {}}
          />
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiCard
            icon={<EuiIcon size="xl" type="logoLogging" aria-hidden={true} />}
            title="Bordered"
            display="plain"
            hasBorder
            description="This one has a plain background color and border."
            onClick={() => {}}
          />
        </EuiFlexItem>
      </EuiFlexGrid>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithChildren: Story = {
  render: function Render() {
    return (
      <EuiFlexGroup gutterSize="l">
        <EuiFlexItem>
          <EuiCard
            textAlign="left"
            title="Lists"
            description="Wrap a list with EuiText size=s to match the description text."
          >
            <EuiText size="s">
              <ul>
                <li>Bullet 1</li>
                <li>Bullet 2</li>
                <li>Bullet 3</li>
              </ul>
            </EuiText>
          </EuiCard>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiCard textAlign="left" title="Replaced description">
            <EuiText size="s">
              <p>Children can replace the description completely.</p>
            </EuiText>
          </EuiCard>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Clickable: Story = {
  args: { isDisabled: false },
  argTypes: { isDisabled: { control: 'boolean' } },
  render: ({ isDisabled }: EuiCardProps) => (
    <EuiCard
      description="Opens the Elastic website."
      href="https://www.elastic.co"
      icon={<EuiIcon size="xxl" type="logoElastic" aria-hidden={true} />}
      isDisabled={isDisabled}
      target="_blank"
      title="Elastic"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithFooter: Story = {
  render: () => (
    <EuiCard
      description="Example of a card's description. Stick to one or two sentences."
      footer={
        <EuiButton aria-label="Go to Elastic" size="s">
          Go for it
        </EuiButton>
      }
      icon={<EuiIcon size="xxl" type="logoElastic" aria-hidden={true} />}
      title="Elastic"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithBetaBadge: Story = {
  render: () => (
    <EuiCard
      betaBadgeProps={{
        label: 'Beta',
        tooltipContent:
          'This module is not GA. Please help us by reporting any bugs.',
      }}
      description="Example of a card's description. Stick to one or two sentences."
      icon={<EuiIcon size="xxl" type="logoElastic" aria-hidden={true} />}
      onClick={() => {}}
      title="Elastic"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const Horizontal: Story = {
  render: () => (
    <EuiCard
      description="Example of a card's description. Stick to one or two sentences."
      icon={<EuiIcon size="xxl" type="logoElastic" aria-hidden={true} />}
      layout="horizontal"
      onClick={() => {}}
      title="Elastic"
    />
  ),
  parameters: { vrt: { skip: true } },
};
