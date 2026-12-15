/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { css } from '@emotion/react';

import {
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../.storybook/utils';
import {
  euiShadow,
  highContrastModeStyles,
  logicalCSS,
} from '../../global_styling';
import { useEuiTheme } from '../../services';
import { EuiPanel, EuiPanelProps, COLORS } from './panel';
import { EuiSplitPanel } from './split_panel';
import { EuiCard } from '../card';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiSpacer } from '../spacer';
import { EuiText } from '../text';
import { EuiTitle } from '../title';

const meta: Meta<EuiPanelProps> = {
  title: 'Layout/EuiPanel',
  component: EuiPanel,
  argTypes: {
    element: {
      options: [undefined, 'div', 'button'],
    },
    ['aria-label']: {
      if: { arg: 'onClick', eq: true },
    },
    color: { control: 'select', options: COLORS },
    hasBorder: { control: 'boolean' },
    hasShadow: { control: 'boolean' },
    paddingSize: { control: 'select', options: ['none', 's', 'm', 'l'] },
  },
  args: {
    paddingSize: 'm',
    borderRadius: 'm',
    color: 'plain',
    hasShadow: false,
    hasBorder: true,
    grow: true,
  },
};
enableFunctionToggleControls(meta, ['onClick']);
disableStorybookControls(meta, ['panelRef']);

export default meta;
type Story = StoryObj<EuiPanelProps>;

export const Playground: Story = {
  args: {
    children: 'Panel content',
  },
};

/* Verifying that borders are applied in correct order */
export const OverlappingPanels: Story = {
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
  args: {
    children: 'Panel content',
  },
  render: function Render(args: EuiPanelProps) {
    return (
      <div css={{ position: 'relative' }}>
        <EuiPanel {...args} />
        <EuiPanel
          {...args}
          css={({ euiTheme }) => ({
            position: 'relative',
            top: `-${euiTheme.size.m}`,
          })}
        />
        <EuiPanel
          {...args}
          css={({ euiTheme }) => ({
            position: 'relative',
            top: `-${euiTheme.size.l}`,
          })}
        />
      </div>
    );
  },
};

export const Kitchensink: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      include: ['color', 'paddingSize'],
    },
  },
  args: {
    children: 'Panel content',
  },
  render: function Render(args: EuiPanelProps) {
    const euiThemeContext = useEuiTheme();
    const { euiTheme } = euiThemeContext;

    return (
      <EuiFlexGroup direction="column" gutterSize="l">
        <EuiFlexGroup direction="column" gutterSize="s">
          <EuiPanel {...args} onClick={undefined} />
          <EuiPanel {...args} onClick={() => {}} />
        </EuiFlexGroup>

        <EuiFlexGroup direction="column" gutterSize="s">
          <EuiPanel {...args} hasBorder={false} hasShadow onClick={undefined} />
          <EuiPanel {...args} hasBorder={false} hasShadow onClick={() => {}} />
        </EuiFlexGroup>

        <EuiFlexGroup direction="column" gutterSize="s">
          <EuiPanel {...args} color="transparent" onClick={undefined} />
          <EuiPanel {...args} color="highlighted" onClick={undefined} />
          <EuiPanel {...args} color="subdued" onClick={undefined} />
          <EuiPanel {...args} color="primary" onClick={undefined} />
          <EuiPanel {...args} color="success" onClick={undefined} />
          <EuiPanel {...args} color="warning" onClick={undefined} />
          <EuiPanel {...args} color="danger" onClick={undefined} />
        </EuiFlexGroup>

        <EuiPanel {...args} onClick={undefined}>
          <div>Content</div>
          <EuiPanel
            color="subdued"
            css={(euiThemeContext) => {
              const { euiTheme } = euiThemeContext;
              return css`
                margin-inline: -${euiTheme.size.base};
                margin-block-start: ${euiTheme.size.base};
                margin-block-end: -${euiTheme.size.base};
                border-start-start-radius: 0;
                border-start-end-radius: 0;

                ${highContrastModeStyles(euiThemeContext, {
                  preferred: `
                    border: none;
                    ${logicalCSS('border-top', `${euiTheme.border.thin}`)}
                  `,
                })}
              `;
            }}
          >
            Footer
          </EuiPanel>
        </EuiPanel>

        <EuiSplitPanel.Outer>
          <EuiSplitPanel.Inner>Top or left panel</EuiSplitPanel.Inner>
          <EuiSplitPanel.Inner color="subdued">
            Bottom or right panel
          </EuiSplitPanel.Inner>
        </EuiSplitPanel.Outer>

        <div
          css={css`
            padding: ${euiTheme.size.base};
            background-color: ${euiTheme.colors.backgroundBasePlain};
            border-radius: ${euiTheme.border.radius.panel};
            ${euiShadow(euiThemeContext)};
          `}
        >
          Custom panel
        </div>
      </EuiFlexGroup>
    );
  },
};

export const KitchensinkDark: Story = {
  ...Kitchensink,
  tags: ['vrt-only'],
  globals: { colorMode: 'DARK' },
};

export const KitchensinkHighContrast: Story = {
  ...Kitchensink,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

export const Grow: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiFlexGroup gutterSize="l">
      <EuiFlexItem>
        <EuiPanel>
          <EuiText>
            <p>Panel with more content.</p>
            <p>Panel with more content.</p>
            <p>Panel with more content.</p>
          </EuiText>
        </EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiPanel>Grows to match the tallest panel.</EuiPanel>
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiPanel grow={false}>Does not grow.</EuiPanel>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Nesting: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel hasBorder={false} hasShadow>
      Panel 1
      <EuiPanel color="subdued">
        Panel 2
        <EuiPanel hasBorder hasShadow={false}>
          Panel 3
        </EuiPanel>
      </EuiPanel>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const Transparent: Story = {
  args: {
    color: 'transparent',
    children: 'Panel content',
  },
  parameters: { vrt: { skip: true } },
};

export const Padding: Story = {
  args: {
    paddingSize: 'l',
    children: 'Panel content',
  },
  parameters: { vrt: { skip: true } },
};

export const WithShadow: Story = {
  args: {
    hasBorder: false,
    hasShadow: true,
    children: 'Panel content',
  },
  parameters: { vrt: { skip: true } },
};

export const ColorAndCorners: Story = {
  args: {
    color: 'subdued',
    borderRadius: 'none',
    children: 'Panel content',
  },
  argTypes: {
    borderRadius: { control: 'select', options: ['none', 'm'] },
  },
  parameters: { vrt: { skip: true } },
};

export const NestedPanelsSameStyle: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel hasBorder hasShadow={false}>
      Panel 1
      <EuiPanel hasBorder hasShadow={false}>
        Panel 2
        <EuiPanel hasBorder hasShadow={false}>
          Panel 3
        </EuiPanel>
      </EuiPanel>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const ReservedPanel: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel color="subdued" hasShadow={false}>
      Panel 1
      <EuiSpacer size="s" />
      <EuiTitle size="xs">
        <span>Sub-heading</span>
      </EuiTitle>
      <EuiSpacer />
      <EuiPanel>Panel 2</EuiPanel>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const ContainmentOnlyPanel: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel color="subdued" hasShadow={false}>
      Panel 1
      <EuiSpacer size="s" />
      <EuiPanel color="transparent" paddingSize="none">
        Panel 2
        <EuiSpacer />
        <EuiPanel hasBorder={false} hasShadow>
          Panel 3
        </EuiPanel>
      </EuiPanel>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const SingleShadowLayer: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel hasBorder hasShadow={false}>
      Panel 1
      <EuiPanel color="subdued">
        Panel 2
        <EuiPanel hasBorder={false} hasShadow>
          Panel 3
        </EuiPanel>
      </EuiPanel>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const StackedShadows: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel hasBorder={false} hasShadow>
      Panel 1
      <EuiPanel hasBorder={false} hasShadow>
        Panel 2
        <EuiPanel hasBorder={false} hasShadow>
          Panel 3
        </EuiPanel>
      </EuiPanel>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const SiblingCards: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel hasBorder hasShadow={false}>
      Panel 1
      <EuiSpacer />
      <EuiPanel color="subdued">
        Panel 2
        <EuiSpacer />
        <EuiFlexGroup>
          <EuiFlexItem>
            <EuiCard
              layout="horizontal"
              title="Card 1"
              titleSize="xs"
              description="Cards are panels too."
            />
          </EuiFlexItem>
          <EuiFlexItem>
            <EuiCard
              layout="horizontal"
              title="Card 2"
              titleSize="xs"
              description="Cards are panels too."
            />
          </EuiFlexItem>
        </EuiFlexGroup>
      </EuiPanel>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const MainAndAsidePanels: Story = {
  render: (_args: EuiPanelProps) => (
    <EuiPanel color="subdued" hasShadow={false}>
      Panel 1
      <EuiSpacer />
      <EuiFlexGroup responsive={false}>
        <EuiFlexItem grow={2}>
          <EuiPanel hasBorder={false} hasShadow>
            Main panel
          </EuiPanel>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiPanel color="transparent" hasBorder>
            Aside panel
          </EuiPanel>
        </EuiFlexItem>
      </EuiFlexGroup>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};
