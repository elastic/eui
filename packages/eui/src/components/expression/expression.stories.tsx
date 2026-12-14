/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { useGeneratedHtmlId } from '../../services';
import { EuiFieldNumber } from '../form';
import { EuiFlexGroup } from '../flex';
import { EuiPopover } from '../popover';

import { COLORS, EuiExpression, EuiExpressionProps } from './expression';

const meta: Meta<EuiExpressionProps> = {
  title: 'Forms/EuiExpression',
  component: EuiExpression,
  args: {
    // Component defaults
    color: 'success',
    display: 'inline',
    textWrap: 'break-word',
    descriptionWidth: '20%',
    uppercase: true,
    isActive: false,
    isInvalid: false,
  },
};

export default meta;
type Story = StoryObj<EuiExpressionProps>;

export const Playground: Story = {
  args: {
    description: 'Hello',
    value: 'World',
  },
};

export const Documentation: Story = {
  args: { color: 'success', display: 'inline', uppercase: true },
  argTypes: {
    color: { control: 'select', options: COLORS },
    display: { control: 'select', options: ['inline', 'columns'] },
    uppercase: { control: 'boolean' },
  },
  render: ({ color, display, uppercase }: EuiExpressionProps) => (
    <>
      <EuiExpression
        color={color}
        description="Select"
        display={display}
        onClick={() => {}}
        uppercase={uppercase}
        value="count(*)"
      />
      <EuiExpression
        color={color}
        description="From"
        display={display}
        uppercase={uppercase}
        value="kibana_sample_data_ky_counties"
      />
    </>
  ),
  parameters: { vrt: { skip: true } },
};

export const ColumnGroup: Story = {
  render: () => (
    <>
      <EuiExpression
        description="indices"
        descriptionWidth="30%"
        display="columns"
        value=".kibana_task_manager, kibana_sample_data_ecommerce"
      />
      <EuiExpression
        description="when"
        descriptionWidth="30%"
        display="columns"
        value="count()"
      />
      <EuiExpression
        description="except"
        descriptionWidth="30%"
        display="columns"
        isInvalid
        value="kibana_sample_data_ky_counties"
      />
    </>
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationWithPopover: Story = {
  render: function Render(_args: EuiExpressionProps) {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);
    const [threshold, setThreshold] = useState(100);
    const popoverId = useGeneratedHtmlId({ prefix: 'expressionPopover' });

    return (
      <EuiPopover
        id={popoverId}
        button={
          <EuiExpression
            description="when count is above"
            value={threshold}
            isActive={isPopoverOpen}
            onClick={() => setIsPopoverOpen(!isPopoverOpen)}
          />
        }
        isOpen={isPopoverOpen}
        closePopover={() => setIsPopoverOpen(false)}
        aria-label="Threshold"
      >
        <EuiFieldNumber
          aria-label="Threshold"
          compressed
          value={threshold}
          onChange={(event) => setThreshold(Number(event.target.value))}
        />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DocumentationTruncate: Story = {
  render: function Render(_args: EuiExpressionProps) {
    return (
      <EuiFlexGroup direction="column" gutterSize="s" style={{ maxWidth: 240 }}>
        <EuiExpression
          description="some very long description"
          value="and a very long string as value"
          textWrap="truncate"
          onClick={() => {}}
        />
        <EuiExpression
          description="indices"
          display="columns"
          value=".kibana_task_manager, kibana_sample_data_ecommerce"
          textWrap="truncate"
          onClick={() => {}}
        />
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const KitchenSink: Story = {
  tags: ['vrt-only'],
  render: () => (
    <div>
      {/* Inline */}
      <EuiExpression description="Select" value="count(*)" onClick={() => {}} />
      <EuiExpression
        description="From"
        value="kibana_sample_data_ky_counties left"
      />
      <EuiExpression
        description="join"
        value="kibana_sample_data_ky_avl right"
        onClick={() => {}}
      />
      <EuiExpression
        description="on"
        value="left.smis = right.kytccountynmbr"
      />
      <EuiExpression
        description="group by"
        value="right.kytccountynmbr"
        onClick={() => {}}
        color="accent"
      />
      <EuiExpression description="sort by" value="count" />

      {/* Columns */}
      <EuiExpression
        display="columns"
        description="indices"
        value={
          <>
            <p>.kibana_task_manager,</p>
            <p>kibana_sample_data_ecommerce</p>
          </>
        }
        onClick={() => {}}
      />
      <EuiExpression
        display="columns"
        description="when"
        value="count()"
        isActive={true}
        onClick={() => {}}
        // Show focus state but hide the outline for VRT
        autoFocus
        css={{ outline: 'none !important' }}
      />
      <EuiExpression
        display="columns"
        description="except"
        value="kibana_sample_data_ky_counties"
        isInvalid={true}
      />
      <EuiExpression
        display="columns"
        description="join"
        descriptionWidth={50}
        value="with custom description width"
      />
    </div>
  ),
};

export const HighContrast: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};
