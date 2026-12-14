/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { useGeneratedHtmlId } from '../../../services';
import { EuiFormFieldset, EuiRadioGroup } from '../../form';
import { EuiSpacer } from '../../spacer';

import { EuiCheckableCard, EuiCheckableCardProps } from './checkable_card';

const meta: Meta<EuiCheckableCardProps> = {
  title: 'Display/EuiCheckableCard',
  component: EuiCheckableCard,
  // NOTE: Storybook isn't correctly inheriting certain props due to the exclusive union,
  // so we have to do some manual polyfilling
  argTypes: {
    labelProps: {
      control: 'object',
      type: { name: 'object', value: { key: { name: 'string' } } },
    },
    checkableType: {
      options: ['radio', 'checkbox'],
      control: 'radio',
    },
    onChange: {
      action: 'onChange',
      type: { name: 'function', required: true },
    },
  },
  args: {
    // Component defaults
    checkableType: 'radio',
    checked: false,
    disabled: false,
    hasBorder: true,
    hasShadow: false,
  },
};

export default meta;
type Story = StoryObj<EuiCheckableCardProps>;

export const Playground: Story = {
  args: {
    id: 'id',
    label: 'Checkable option',
  },
};

export const WithNonInteractiveChildren: Story = {
  args: {
    id: 'checkable-card-non-interactive',
    label: 'Service Plan',
    children: (
      <div>
        <p>Basic plan includes:</p>
        <ul>
          <li>Up to 5 users</li>
          <li>10GB storage</li>
          <li>Email support</li>
        </ul>
        <p>Perfect for small teams getting started.</p>
      </div>
    ),
  },
};

export const WithInteractiveChildren: Story = {
  args: {
    id: 'checkable-card-interactive',
    label: 'Advanced Configuration',
    children: (
      <div>
        <p>Customize your settings:</p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            alert('Button clicked!');
          }}
          style={{
            margin: '8px 0',
            padding: '4px 8px',
            backgroundColor: '#0066CC',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Configure Settings
        </button>
        <p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              alert('Link clicked!');
            }}
          >
            Learn more about advanced features
          </a>
        </p>
      </div>
    ),
  },
};

export const Documentation: Story = {
  args: { checkableType: 'checkbox', checked: false, disabled: false },
  argTypes: {
    checkableType: { control: 'select', options: ['radio', 'checkbox'] },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  render: ({ checkableType, checked, disabled }: EuiCheckableCardProps) => (
    <EuiCheckableCard
      checkableType={checkableType}
      checked={checked}
      disabled={disabled}
      id="checkable-card-documentation"
      label="Example option"
      onChange={() => {}}
      value="checkbox1"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationChildren: Story = {
  render: function Render() {
    const [radio, setRadio] = useState('basic');
    const [nestedRadio, setNestedRadio] = useState('nestedRadio1');
    const radioGroupId = useGeneratedHtmlId({ prefix: 'radioGroup' });
    const nestedRadioGroupId = useGeneratedHtmlId({
      prefix: 'nestedRadioGroup',
    });
    const basicId = useGeneratedHtmlId({ prefix: 'checkableCard' });
    const customId = useGeneratedHtmlId({ prefix: 'checkableCard' });

    const nestedOptions = [
      { id: 'nestedRadio1', label: 'Nested option one' },
      { id: 'nestedRadio2', label: 'Nested option two' },
    ];

    return (
      <EuiFormFieldset legend={{ children: 'Plan' }}>
        <EuiCheckableCard
          id={basicId}
          label="Basic"
          name={radioGroupId}
          value="basic"
          checked={radio === 'basic'}
          onChange={() => setRadio('basic')}
        />
        <EuiSpacer size="m" />
        <EuiCheckableCard
          id={customId}
          label="Custom"
          name={radioGroupId}
          value="custom"
          checked={radio === 'custom'}
          onChange={() => setRadio('custom')}
        >
          <EuiRadioGroup
            name={nestedRadioGroupId}
            options={nestedOptions}
            idSelected={nestedRadio}
            onChange={(id) => setNestedRadio(id)}
            disabled={radio !== 'custom'}
          />
        </EuiCheckableCard>
      </EuiFormFieldset>
    );
  },
  parameters: { vrt: { skip: true } },
};

/* VRT */

export const Checked: Story = {
  tags: ['vrt-only'],
  args: {
    id: 'id',
    label: 'Checkable option',
    checked: true,
  },
};
