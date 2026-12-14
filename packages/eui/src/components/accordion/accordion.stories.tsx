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

export const Documentation: Story = {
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

export const DocumentationControlled: Story = {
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

export const DocumentationInteractiveButtonContent: Story = {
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
