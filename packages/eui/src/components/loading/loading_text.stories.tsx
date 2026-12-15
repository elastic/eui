/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { logicalCSS } from '../../global_styling';
import { EuiAccordion } from '../accordion';
import { EuiFlexGroup } from '../flex';
import { EuiText } from '../text';

import { EuiLoadingText, EuiLoadingTextProps } from './loading_text';

const meta: Meta<EuiLoadingTextProps> = {
  title: 'Display/EuiLoadingText',
  component: EuiLoadingText,
  argTypes: {
    // Inherited from the HTML attributes. It isn't valid on a plain span or p.
    'aria-label': { table: { disable: true } },
    isLoading: { control: 'boolean' },
  },
  args: {
    children: 'I need to look this up, checking…',
    isLoading: true,
  },
};

export default meta;
type Story = StoryObj<EuiLoadingTextProps>;

const finishedSteps = [
  'Searched the logs index for errors in the last hour.',
  'Found 42 matching documents across 3 services.',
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
          // The loading text's live region would otherwise become part of the name
          'aria-label': isLoading ? 'Thinking' : 'Done thinking',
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
              {isLoading ? 'Thinking' : 'Done thinking'}
            </EuiLoadingText>
          </EuiText>
        }
      >
        <EuiText size="s" color="subdued">
          {finishedSteps.map((step) => (
            <EuiLoadingText key={step} component="p" isLoading={false}>
              {step}
            </EuiLoadingText>
          ))}
          <EuiLoadingText component="p" isLoading={isLoading}>
            {children}
          </EuiLoadingText>
        </EuiText>
      </EuiAccordion>
      {!isLoading && (
        <EuiText size="s" color="subdued">
          <p>This is additional content</p>
        </EuiText>
      )}
    </div>
  );
};

export const Playground: Story = {};

/**
 * Open while reasoning is still coming in: finished steps are plain and the
 * current step shimmers. `isLoading` false collapses it to "Thought" and shows
 * the finished line underneath. The arrow expands and collapses it either way.
 */
export const WithAccordion: Story = {
  render: (args) => <ThinkingAccordion {...args} />,
};

/**
 * The shimmer stays inline, so a long line wraps and a sibling can follow it.
 */
export const MultiLine: Story = {
  parameters: {
    controls: { exclude: ['children'] },
  },
  render: (args) => (
    <div
      css={css`
        ${logicalCSS('max-width', '280px')}
      `}
    >
      <EuiText size="s" color="subdued">
        <EuiLoadingText {...args}>
          Reading the cluster settings and preparing a summary of the matching
          indices
        </EuiLoadingText>
        <span> - failed</span>
      </EuiText>
    </div>
  ),
};

export const InheritedColor: Story = {
  parameters: {
    controls: { exclude: ['children'] },
  },
  render: (args) => (
    <EuiFlexGroup direction="column" gutterSize="m">
      <EuiText size="s" color="subdued">
        <EuiLoadingText {...args}>Indexing the latest documents</EuiLoadingText>
      </EuiText>
      <EuiText size="s" color="danger">
        <EuiLoadingText {...args}>2 tools failed</EuiLoadingText>
      </EuiText>
    </EuiFlexGroup>
  ),
};
