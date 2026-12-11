/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { useCurrentEuiBreakpoint } from '../../services/breakpoint';
import { EuiButton } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiFlyout, EuiFlyoutBody, EuiFlyoutHeader } from '../flyout';
import { EuiRange } from '../form/range';
import { EuiPanel } from '../panel';
import { EuiShowFor } from '../responsive';
import { EuiSpacer } from '../spacer';
import { EuiText } from '../text';
import { EuiTitle } from '../title';
import {
  EuiBreakpointContainer,
  EuiBreakpointContainerProps,
} from './breakpoint_container';

const BreakpointReadout = () => {
  const breakpoint = useCurrentEuiBreakpoint();
  return (
    <EuiText size="s">
      <p>
        Active JS breakpoint: <strong>{breakpoint}</strong>
        {' · '}
        <EuiShowFor sizes={['xs', 's']}>Compact layout (xs/s)</EuiShowFor>
        <EuiShowFor sizes={['m', 'l', 'xl']}>Wide layout (m+)</EuiShowFor>
      </p>
    </EuiText>
  );
};

const ResizableDemo = () => {
  const [width, setWidth] = useState(680);
  const [isFlyoutOpen, setIsFlyoutOpen] = useState(false);

  return (
    <div>
      <EuiRange
        min={360}
        max={1280}
        value={width}
        onChange={(e) => setWidth(Number(e.currentTarget.value))}
        showValue
        aria-label="Container width"
      />
      <EuiSpacer size="m" />
      <EuiBreakpointContainer
        style={{
          width,
          maxWidth: '100%',
          border: '1px dashed currentColor',
          padding: 16,
        }}
      >
        <BreakpointReadout />
        <EuiSpacer size="m" />
        <EuiFlexGroup>
          <EuiFlexItem>
            <EuiPanel hasBorder>
              <EuiText size="s">
                First flex item (stacks below m = 768px)
              </EuiText>
            </EuiPanel>
          </EuiFlexItem>
          <EuiFlexItem>
            <EuiPanel hasBorder>
              <EuiText size="s">Second flex item</EuiText>
            </EuiPanel>
          </EuiFlexItem>
        </EuiFlexGroup>
        <EuiSpacer size="m" />
        <EuiButton size="s" onClick={() => setIsFlyoutOpen(true)}>
          Open portaled flyout
        </EuiButton>
        {isFlyoutOpen && (
          <EuiFlyout
            aria-label="Portaled flyout demo"
            onClose={() => setIsFlyoutOpen(false)}
            size="s"
          >
            <EuiFlyoutHeader hasBorder>
              <EuiTitle size="m">
                <h2>Portaled flyout (follows body fallback)</h2>
              </EuiTitle>
            </EuiFlyoutHeader>
            <EuiFlyoutBody>
              <BreakpointReadout />
            </EuiFlyoutBody>
          </EuiFlyout>
        )}
      </EuiBreakpointContainer>
    </div>
  );
};

const meta: Meta<EuiBreakpointContainerProps> = {
  title: 'Layout/EuiBreakpointContainer',
  component: EuiBreakpointContainer,
};

export default meta;
type Story = StoryObj<EuiBreakpointContainerProps>;

export const Playground: Story = {
  render: () => <ResizableDemo />,
};
