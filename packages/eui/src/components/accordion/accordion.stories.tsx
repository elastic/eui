/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiAccordion, EuiAccordionProps } from './accordion';
import { EuiButton, EuiButtonEmpty } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiFieldText, EuiFormRow } from '../form';
import { EuiIcon } from '../icon';
import { EuiPanel } from '../panel';
import { EuiSpacer } from '../spacer';
import { EuiText } from '../text';
import { EuiTitle } from '../title';

const meta: Meta<EuiAccordionProps> = {
  title: 'Layout/EuiAccordion',
  component: EuiAccordion,
  argTypes: {
    forceState: {
      options: [undefined, 'closed', 'open'],
    },
  },
  args: {
    // Component defaults
    role: 'group',
    element: 'div',
    buttonElement: 'button',
    arrowDisplay: 'left',
    borders: 'none',
    initialIsOpen: false,
    isDisabled: false,
    isLoading: false,
    isLoadingMessage: '',
  },
};

export default meta;
type Story = StoryObj<EuiAccordionProps>;

export const Playground: Story = {
  args: {
    buttonContent: 'Accordion toggle content',
    children: 'Accordion content',
  },
};

export const NestedAccordion: Story = {
  render: (args) => (
    <EuiAccordion {...args} buttonContent="Parent accordion" initialIsOpen>
      <EuiAccordion
        {...args}
        data-test-subj={
          args['data-test-subj'] && `${args['data-test-subj']}--child`
        }
        buttonContent="Child accordion"
        initialIsOpen
      >
        Child accordion content
      </EuiAccordion>
    </EuiAccordion>
  ),
};

export const Basic: Story = {
  args: { arrowDisplay: 'left', isDisabled: false },
  argTypes: {
    arrowDisplay: { control: 'select', options: ['left', 'right', 'none'] },
    isDisabled: { control: 'boolean' },
  },
  render: ({ arrowDisplay, isDisabled }: EuiAccordionProps) => (
    <EuiAccordion
      arrowDisplay={arrowDisplay}
      buttonContent="Click to toggle"
      id="accordion-docs"
      isDisabled={isDisabled}
    >
      Accordion content
    </EuiAccordion>
  ),
  parameters: { vrt: { skip: true } },
};

export const Controlled: Story = {
  render: function Render(_args: EuiAccordionProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <EuiFlexGroup direction="column" alignItems="flexStart">
        <EuiFlexItem grow={false}>
          <EuiButton size="s" onClick={() => setIsOpen(!isOpen)}>
            Toggle from outside
          </EuiButton>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiAccordion
            buttonContent="Controlled accordion"
            forceState={isOpen ? 'open' : 'closed'}
            id="accordion-docs-controlled"
            onToggle={setIsOpen}
          >
            Accordion content
          </EuiAccordion>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const InteractiveButtonContent: Story = {
  render: (_args: EuiAccordionProps) => (
    <EuiAccordion
      buttonContent={
        <EuiButtonEmpty
          onClick={(event: React.MouseEvent) => event.stopPropagation()}
        >
          Nested button
        </EuiButtonEmpty>
      }
      buttonElement="div"
      id="accordion-docs-interactive"
    >
      Accordion content
    </EuiAccordion>
  ),
  parameters: { vrt: { skip: true } },
};

export const InitiallyOpen: Story = {
  args: {
    buttonContent: 'Opened on initial render',
    children: 'Accordion content',
    id: 'accordion-initially-open',
    initialIsOpen: true,
  },
  parameters: { vrt: { skip: true } },
};

export const WithExtraAction: Story = {
  render: (_args: EuiAccordionProps) => (
    <EuiAccordion
      buttonContent="Accordion with an extra action"
      extraAction={<EuiButton size="s">Extra action</EuiButton>}
      id="accordion-extra-action"
    >
      Accordion content
    </EuiAccordion>
  ),
  parameters: { vrt: { skip: true } },
};

export const Loading: Story = {
  args: {
    buttonContent: 'Loading accordion',
    children: 'Accordion content',
    extraAction: <EuiButton size="s">Extra action</EuiButton>,
    id: 'accordion-loading',
    initialIsOpen: true,
    isLoading: true,
    isLoadingMessage: true,
  },
  argTypes: {
    isLoading: { control: 'boolean' },
  },
  parameters: { vrt: { skip: true } },
};

export const Disabled: Story = {
  args: {
    buttonContent: 'Disabled accordion',
    children: 'Accordion content',
    id: 'accordion-disabled',
    initialIsOpen: true,
    isDisabled: true,
  },
  parameters: { vrt: { skip: true } },
};

export const DynamicContent: Story = {
  render: function Render(_args: EuiAccordionProps) {
    const [lines, setLines] = useState(2);

    return (
      <EuiAccordion
        buttonContent="Accordion with changing content"
        id="accordion-dynamic-content"
        initialIsOpen
        paddingSize="m"
      >
        {Array.from({ length: lines }, (_, i) => (
          <p key={i}>Line {i + 1}</p>
        ))}
        <EuiSpacer size="s" />
        <EuiButton size="s" onClick={() => setLines(lines + 1)}>
          Add a line
        </EuiButton>
      </EuiAccordion>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PaddingAndBorders: Story = {
  args: { borders: 'horizontal', paddingSize: 'm' },
  argTypes: {
    borders: { control: 'select', options: ['none', 'horizontal', 'all'] },
    paddingSize: { control: 'select', options: ['none', 's', 'm', 'l'] },
  },
  render: ({ borders, paddingSize }: EuiAccordionProps) => (
    <EuiAccordion
      borders={borders}
      buttonContent="Accordion with padding and borders"
      buttonProps={{ paddingSize: 'm' }}
      id="accordion-padding-borders"
      initialIsOpen
      paddingSize={paddingSize}
    >
      Accordion content
    </EuiAccordion>
  ),
  parameters: { vrt: { skip: true } },
};

export const TruncatedTitle: Story = {
  render: (_args: EuiAccordionProps) => (
    <EuiAccordion
      buttonContent="A very long accordion title that does not fit in the available width and gets truncated"
      buttonContentClassName="eui-textTruncate"
      id="accordion-truncated-title"
      style={{ maxWidth: 240 }}
    >
      Accordion content
    </EuiAccordion>
  ),
  parameters: { vrt: { skip: true } },
};

export const MultipleAccordions: Story = {
  render: (_args: EuiAccordionProps) => (
    <EuiPanel hasShadow={false} paddingSize="none">
      <EuiAccordion
        buttonContent="First accordion"
        id="accordion-multiple-1"
        paddingSize="m"
      >
        First accordion content
      </EuiAccordion>
      <EuiSpacer />
      <EuiAccordion
        buttonContent="Second accordion"
        id="accordion-multiple-2"
        paddingSize="m"
      >
        Second accordion content
      </EuiAccordion>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const StyledForForms: Story = {
  render: (_args: EuiAccordionProps) => (
    <EuiAccordion
      borders="horizontal"
      buttonContent={
        <EuiFlexGroup gutterSize="s" alignItems="center" responsive={false}>
          <EuiFlexItem grow={false}>
            <EuiIcon aria-hidden type="logoWebhook" size="m" />
          </EuiFlexItem>
          <EuiFlexItem>
            <EuiTitle size="xs">
              <h3>Webhook</h3>
            </EuiTitle>
            <EuiText size="s" color="subdued">
              Sends a POST request to www.example.com/some/path/
            </EuiText>
          </EuiFlexItem>
        </EuiFlexGroup>
      }
      buttonProps={{ paddingSize: 'm' }}
      element="fieldset"
      extraAction={
        <EuiButtonEmpty color="danger" iconType="trash" size="s">
          Delete
        </EuiButtonEmpty>
      }
      id="accordion-styled-for-forms"
      initialIsOpen
      paddingSize="m"
    >
      <EuiFormRow label="URL">
        <EuiFieldText placeholder="www.example.com/some/path/" />
      </EuiFormRow>
    </EuiAccordion>
  ),
  parameters: { vrt: { skip: true } },
};
