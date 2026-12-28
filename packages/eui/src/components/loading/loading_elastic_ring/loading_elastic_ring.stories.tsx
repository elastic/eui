/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { CSSProperties, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiButton } from '../../button';
import { EuiSpacer } from '../../spacer';

import {
  EuiLoadingElasticRing,
  EuiLoadingElasticRingProps,
  MODES,
} from './loading_elastic_ring';
import { SLOWDOWN_PROPERTY } from './constants';

const meta: Meta<EuiLoadingElasticRingProps> = {
  title: 'Display/EuiLoadingElasticRing',
  component: EuiLoadingElasticRing,
  argTypes: {
    mode: { control: 'select', options: [...MODES] },
  },
  args: {
    mode: 'sweep',
    loading: true,
  },
};

export default meta;
type Story = StoryObj<EuiLoadingElasticRingProps>;

export const Playground: Story = {};

export const ToggleLoading: Story = {
  parameters: {
    // functional testing story only
    vrt: { skip: true },
  },
  render: function Render(args) {
    const [loading, setLoading] = useState(true);
    return (
      <>
        <EuiButton size="s" onClick={() => setLoading((v) => !v)}>
          {loading ? 'Pause' : 'Play'}
        </EuiButton>
        <EuiSpacer size="m" />
        <EuiLoadingElasticRing {...args} loading={loading} />
      </>
    );
  },
};

// POC: to check the animation in slow motion. The loop runs `slowdown` times
// slower, and so is the settle (Pause).
type SlowMotionArgs = EuiLoadingElasticRingProps & { slowdown: number };

export const SlowMotion: StoryObj<SlowMotionArgs> = {
  name: 'REMOVE ME: Slow Motion',
  parameters: {
    // functional testing story only
    vrt: { skip: true },
  },
  argTypes: {
    slowdown: { control: { type: 'range', min: 1, max: 20, step: 0.5 } },
  },
  args: { slowdown: 4 },
  render: function Render({ slowdown, ...args }) {
    const [loading, setLoading] = useState(true);

    return (
      <>
        <EuiButton size="s" onClick={() => setLoading((v) => !v)}>
          {loading ? 'Pause' : 'Play'}
        </EuiButton>
        <EuiSpacer size="m" />
        <EuiLoadingElasticRing
          {...args}
          loading={loading}
          style={{ [SLOWDOWN_PROPERTY]: slowdown } as CSSProperties}
        />
      </>
    );
  },
};
