/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { ReactNode, useEffect, useState } from 'react';
import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { logicalCSS } from '../../global_styling';
import { useEuiTheme } from '../../services';
import { disableStorybookControls } from '../../../.storybook/utils';
import { EuiAccordion } from '../accordion';
import { EuiFlexGroup } from '../flex';
import { EuiText } from '../text';

import { EuiLoadingText, EuiLoadingTextProps } from './loading_text';

const meta: Meta<EuiLoadingTextProps> = {
  title: 'Display/EuiLoadingText',
  component: EuiLoadingText,
  args: {
    children: 'I need to look up this thing, blah blah blah…',
    isLoading: true,
  },
};

export default meta;
type Story = StoryObj<EuiLoadingTextProps>;

const finishedSteps = [
  'Searched the logs index for errors in the last hour',
  'Found 42 matching documents across 3 services',
];

const ThinkingAccordion = ({
  children,
  isLoading = true,
}: EuiLoadingTextProps) => {
  const [isOpen, setIsOpen] = useState(isLoading);

  useEffect(() => {
    setIsOpen(isLoading);
  }, [isLoading]);

  return (
    <div
      css={css`
        ${logicalCSS('max-width', '360px')}
      `}
    >
      <EuiAccordion
        id="loadingTextThinking"
        forceState={isOpen ? 'open' : 'closed'}
        onToggle={setIsOpen}
        buttonProps={{
          css: css`
            &:hover,
            &:focus:not(:focus-visible) {
              text-decoration: none;
            }
          `,
        }}
        arrowDisplay="right"
        paddingSize="s"
        buttonContent={
          <EuiText size="s" component="span" color="subdued">
            <EuiLoadingText isLoading={isLoading}>
              {isLoading ? 'Thinking' : 'Thought'}
            </EuiLoadingText>
          </EuiText>
        }
      >
        <EuiText size="s" color="subdued">
          {finishedSteps.map((step) => (
            <p key={step}>
              <EuiLoadingText isLoading={false}>{step}</EuiLoadingText>
            </p>
          ))}
          <p>
            <EuiLoadingText isLoading={isLoading}>{children}</EuiLoadingText>
          </p>
        </EuiText>
      </EuiAccordion>
      {!isLoading && (
        <EuiText size="s" color="subdued">
          <p>yadda yadda yadda (tool call)</p>
        </EuiText>
      )}
    </div>
  );
};

/**
 * Open while reasoning is still coming in: finished steps are plain and the
 * current step shimmers. `isLoading` false collapses it to "Thought" and shows
 * the finished line underneath. The arrow expands and collapses it either way.
 */
export const Playground: Story = {
  render: (args) => <ThinkingAccordion {...args} />,
};

/**
 * Matches a collapsed timeline row: the row owns the color, `EuiText` owns the
 * size, and the paragraph owns the live region.
 */
const StatusRow = ({ children }: { children: ReactNode }) => {
  const { euiTheme } = useEuiTheme();

  return (
    <div
      css={css`
        color: ${euiTheme.colors.textDisabled};
      `}
    >
      <EuiText size="s" color="inherit">
        {children}
      </EuiText>
    </div>
  );
};

export const StatusLine: Story = {
  render: () => (
    <StatusRow>
      <p role="status">
        <EuiLoadingText>2 tools running…</EuiLoadingText>
      </p>
      <p role="status">
        <EuiLoadingText isLoading={false}>2 tools ran</EuiLoadingText>
      </p>
    </StatusRow>
  ),
};
disableStorybookControls(StatusLine, ['children', 'isLoading']);

/**
 * The shimmer stays inline, so a long line wraps and a sibling can follow it.
 */
export const WrappingLine: Story = {
  render: () => (
    <div
      css={css`
        ${logicalCSS('max-width', '280px')}
      `}
    >
      <EuiText size="s" color="subdued">
        <EuiLoadingText>
          Reading the cluster settings and preparing a summary of the matching
          indices
        </EuiLoadingText>
        <span> — failed</span>
      </EuiText>
    </div>
  ),
};
disableStorybookControls(WrappingLine, ['children', 'isLoading']);

export const InheritedColor: Story = {
  render: () => (
    <EuiFlexGroup direction="column" gutterSize="m">
      <EuiText size="s" color="subdued">
        <EuiLoadingText>Indexing the latest documents</EuiLoadingText>
      </EuiText>
      <EuiText size="s" color="danger">
        <EuiLoadingText>2 tools failed</EuiLoadingText>
      </EuiText>
    </EuiFlexGroup>
  ),
};
disableStorybookControls(InheritedColor, ['children', 'isLoading']);
