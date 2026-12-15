/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiStat, EuiStatProps, ALIGNMENTS, COLORS } from './stat';
import React from 'react';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiIcon } from '../icon';
import { EuiPanel } from '../panel';
import { EuiTextColor } from '../text';
import { TITLE_SIZES } from '../title/title';

const meta: Meta<EuiStatProps> = {
  title: 'Display/EuiStat',
  component: EuiStat,
  argTypes: {
    title: { control: 'text' },
    isLoading: { control: 'boolean' },
    reverse: { control: 'boolean' },
    textAlign: { control: 'select', options: ALIGNMENTS },
    titleSize: { control: 'select', options: TITLE_SIZES },
  },
  args: {
    textAlign: 'left',
    titleColor: 'default',
    titleSize: 'l',
    titleElement: 'p',
    descriptionElement: 'p',
    isLoading: false,
    reverse: false,
  },
};

export default meta;
type Story = StoryObj<EuiStatProps>;

export const Playground: Story = {
  args: {
    title: '999,999',
    description: 'description',
  },
};

export const WithTrend: Story = {
  render: (_args: EuiStatProps) => (
    <EuiPanel hasBorder>
      <EuiFlexGroup responsive={false}>
        <EuiFlexItem>
          <EuiStat description="Successes" title="22,550" titleColor="success">
            <EuiTextColor color="success">
              <EuiIcon type="sortUp" aria-hidden={true} /> 27,83%
            </EuiTextColor>
          </EuiStat>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiStat description="Errors" title="1,554" titleColor="danger">
            <EuiTextColor color="danger">
              <EuiIcon type="sortDown" aria-hidden={true} /> 66,55%
            </EuiTextColor>
          </EuiStat>
        </EuiFlexItem>
      </EuiFlexGroup>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const TitleColor: Story = {
  args: {
    title: '22,550',
    description: 'Successes',
    titleColor: 'success',
  },
  argTypes: {
    titleColor: { control: 'select', options: COLORS },
  },
  parameters: { vrt: { skip: true } },
};
