/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { faker } from '@faker-js/faker';

import { enableFunctionToggleControls } from '../../../.storybook/utils';
import { EuiButton, EuiButtonIcon } from '../button';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiPanel } from '../panel';
import { EuiSpacer } from '../spacer';
import { EuiToolTip } from '../tool_tip';
import { EuiStat } from '../stat';
import { EuiText } from '../text';
import { EuiTitle } from '../title';
import { useIsWithinBreakpoints } from '../../services';
import {
  EuiResizableContainer,
  EuiResizableContainerProps,
} from './resizable_container';

faker.seed(42);

const placeholderText = (
  <>
    <p>{faker.lorem.sentences(5)}</p>
    <p>{faker.lorem.sentences(5)}</p>
    <p>{faker.lorem.sentences(5)}</p>
  </>
);

const TwoColumns: EuiResizableContainerProps['children'] = (
  EuiResizablePanel,
  EuiResizableButton
) => (
  <>
    <EuiResizablePanel initialSize={50} tabIndex={0}>
      <EuiText>{placeholderText}</EuiText>
    </EuiResizablePanel>

    <EuiResizableButton accountForScrollbars="both" />

    <EuiResizablePanel initialSize={50} tabIndex={0}>
      <EuiText>{placeholderText}</EuiText>
    </EuiResizablePanel>
  </>
);

const ThreeColumns: EuiResizableContainerProps['children'] = (
  EuiResizablePanel,
  EuiResizableButton
) => (
  <>
    <EuiResizablePanel initialSize={40} tabIndex={0}>
      <EuiText>{placeholderText}</EuiText>
    </EuiResizablePanel>

    <EuiResizableButton accountForScrollbars="both" />

    <EuiResizablePanel initialSize={40} tabIndex={0}>
      <EuiText>{placeholderText}</EuiText>
    </EuiResizablePanel>

    <EuiResizableButton accountForScrollbars="both" />

    <EuiResizablePanel initialSize={20} tabIndex={0}>
      <EuiText>{placeholderText}</EuiText>
    </EuiResizablePanel>
  </>
);

const WithMinSize: EuiResizableContainerProps['children'] = (
  EuiResizablePanel,
  EuiResizableButton
) => (
  <>
    <EuiResizablePanel initialSize={50} minSize="200px" tabIndex={0}>
      <EuiText>
        {placeholderText}
        {placeholderText}
        {placeholderText}
      </EuiText>
    </EuiResizablePanel>

    <EuiResizableButton accountForScrollbars="both" />

    <EuiResizablePanel initialSize={50} minSize="200px" tabIndex={0}>
      <EuiText>
        {placeholderText}
        {placeholderText}
        {placeholderText}
      </EuiText>
    </EuiResizablePanel>
  </>
);

const SingleCollapsible: EuiResizableContainerProps['children'] = (
  EuiResizablePanel,
  EuiResizableButton
) => (
  <>
    <EuiResizablePanel mode="collapsible" initialSize={30}>
      <EuiText>
        {placeholderText}
        {placeholderText}
        {placeholderText}
      </EuiText>
    </EuiResizablePanel>

    <EuiResizableButton accountForScrollbars="both" />

    <EuiResizablePanel initialSize={70} mode="main">
      <EuiText>
        {placeholderText}
        {placeholderText}
        {placeholderText}
      </EuiText>
    </EuiResizablePanel>
  </>
);

const MultiCollapsible: EuiResizableContainerProps['children'] = (
  EuiResizablePanel,
  EuiResizableButton
) => (
  <>
    <EuiResizablePanel initialSize={20} mode="collapsible">
      <EuiText>
        {placeholderText}
        {placeholderText}
        {placeholderText}
      </EuiText>
    </EuiResizablePanel>

    <EuiResizableButton accountForScrollbars="both" />

    <EuiResizablePanel initialSize={60} mode="main">
      <EuiText>
        {placeholderText}
        {placeholderText}
        {placeholderText}
      </EuiText>
    </EuiResizablePanel>

    <EuiResizableButton accountForScrollbars="both" />

    <EuiResizablePanel initialSize={20} mode="collapsible">
      <EuiText>
        {placeholderText}
        {placeholderText}
        {placeholderText}
      </EuiText>
    </EuiResizablePanel>
  </>
);

const meta: Meta<EuiResizableContainerProps> = {
  title: 'Layout/EuiResizableContainer/EuiResizableContainer',
  component: EuiResizableContainer,
  parameters: {
    codeSnippet: {
      // TODO: enable once render functions are supported
      skip: true,
    },
  },
  args: {
    direction: 'horizontal',
  },
};
enableFunctionToggleControls(meta, [
  'onPanelWidthChange',
  'onToggleCollapsed',
  'onResizeStart',
  'onResizeEnd',
]);

export default meta;
type Story = StoryObj<EuiResizableContainerProps>;

export const Playground: Story = {
  argTypes: {
    children: {
      control: 'select',
      options: ['2 columns', '3 columns', 'With MinSize'],
      description:
        'Select an option to show examples using EuiResizablePanel and EuiResizableButton',
      mapping: {
        '2 columns': TwoColumns,
        '3 columns': ThreeColumns,
        'With MinSize': WithMinSize,
      },
    },
  },
  args: {
    children: '2 columns' as unknown as any, // overwriting expected type to use children select control instead of function
    style: { height: '50vh' },
  },
};

export const CollapsiblePanels: Story = {
  argTypes: {
    children: {
      control: 'radio',
      options: ['Single', 'Multiple'],
      description:
        'Select an option to show examples of EuiResizablePanel with mode={"collapsible" | "main"}. Click the resizable button element to collapse a column.',
      mapping: {
        Single: SingleCollapsible,
        Multiple: MultiCollapsible,
      },
    },
  },
  args: {
    children: 'Single' as unknown as any,
    style: { height: '50vh' },
  },
};

export const Basic: Story = {
  args: { direction: 'horizontal' },
  argTypes: {
    direction: { control: 'select', options: ['horizontal', 'vertical'] },
  },
  render: ({ direction }: EuiResizableContainerProps) => (
    <EuiResizableContainer direction={direction} style={{ height: '200px' }}>
      {(EuiResizablePanel, EuiResizableButton) => (
        <>
          <EuiResizablePanel initialSize={50} minSize="30%" tabIndex={0}>
            <EuiText>
              <p>First panel</p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton />

          <EuiResizablePanel initialSize={50} minSize="30%" tabIndex={0}>
            <EuiText>
              <p>Second panel</p>
            </EuiText>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithCollapsiblePanel: Story = {
  render: (_args: EuiResizableContainerProps) => (
    <EuiResizableContainer style={{ height: '200px' }}>
      {(EuiResizablePanel, EuiResizableButton) => (
        <>
          <EuiResizablePanel
            initialSize={30}
            minSize="20%"
            mode="collapsible"
            tabIndex={0}
          >
            <EuiText>
              <p>Collapsible panel</p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton />

          <EuiResizablePanel initialSize={70} mode="main" tabIndex={0}>
            <EuiText>
              <p>Main panel</p>
            </EuiText>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};

export const StyledPanels: Story = {
  render: (_args: EuiResizableContainerProps) => (
    <EuiResizableContainer style={{ height: '200px' }}>
      {(EuiResizablePanel, EuiResizableButton) => (
        <>
          <EuiResizablePanel initialSize={30} color="subdued" tabIndex={0}>
            <EuiText size="s">
              <p>
                This panel changes the background with{' '}
                <code>color=&quot;subdued&quot;</code>.
              </p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton />

          <EuiResizablePanel
            initialSize={40}
            color="plain"
            hasShadow
            borderRadius="m"
            wrapperPadding="m"
            minSize="20%"
            tabIndex={0}
          >
            <EuiText size="s">
              <p>
                This panel adds back the panel styles and pads the wrapping div,
                so the scroll stays inside the panel.
              </p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton />

          <EuiResizablePanel initialSize={30} color="subdued" tabIndex={0}>
            <EuiPanel>
              <EuiText size="s">
                <p>This panel holds an inner panel that does not stretch.</p>
              </EuiText>
            </EuiPanel>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};

export const ControlledWidths: Story = {
  render: function Render(_args: EuiResizableContainerProps) {
    const defaultSizes = { first: 50, second: 50 };
    const [sizes, setSizes] = useState<Record<string, number>>(defaultSizes);

    return (
      <>
        <EuiFlexGroup gutterSize="s" responsive={false}>
          <EuiFlexItem grow={false}>
            <EuiButton size="s" onClick={() => setSizes(defaultSizes)}>
              Reset to defaults
            </EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton
              size="s"
              onClick={() => setSizes({ first: 30, second: 70 })}
            >
              30x70
            </EuiButton>
          </EuiFlexItem>
          <EuiFlexItem grow={false}>
            <EuiButton
              size="s"
              onClick={() => setSizes({ first: 80, second: 20 })}
            >
              80x20
            </EuiButton>
          </EuiFlexItem>
        </EuiFlexGroup>
        <EuiSpacer />
        <EuiResizableContainer
          style={{ height: '200px' }}
          onPanelWidthChange={(newSizes) =>
            setSizes((prevSizes) => ({ ...prevSizes, ...newSizes }))
          }
        >
          {(EuiResizablePanel, EuiResizableButton) => (
            <>
              <EuiResizablePanel
                id="first"
                size={sizes.first}
                minSize="20%"
                tabIndex={0}
              >
                <EuiText>
                  <p>First panel</p>
                </EuiText>
              </EuiResizablePanel>

              <EuiResizableButton />

              <EuiResizablePanel
                id="second"
                size={sizes.second}
                minSize="20%"
                tabIndex={0}
              >
                <EuiText>
                  <p>Second panel</p>
                </EuiText>
              </EuiResizablePanel>
            </>
          )}
        </EuiResizableContainer>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Vertical: Story = {
  render: (_args: EuiResizableContainerProps) => (
    <EuiResizableContainer direction="vertical" style={{ height: '300px' }}>
      {(EuiResizablePanel, EuiResizableButton) => (
        <>
          <EuiResizablePanel initialSize={60} minSize="40%" tabIndex={0}>
            <EuiText>
              <p>Top panel</p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton accountForScrollbars="both" />

          <EuiResizablePanel initialSize={40} minSize="10%" tabIndex={0}>
            <EuiText>
              <p>Bottom panel</p>
            </EuiText>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};

export const ResizeCallbacks: Story = {
  render: function Render(_args: EuiResizableContainerProps) {
    const [trigger, setTrigger] = useState<'pointer' | 'key'>();
    const [sizes, setSizes] = useState<Record<string, number>>({
      first: 50,
      second: 50,
    });

    return (
      <EuiFlexGroup direction="column">
        <EuiFlexItem>
          <EuiFlexGroup>
            <EuiFlexItem>
              <EuiPanel>
                <EuiStat
                  title={trigger ?? ''}
                  titleSize="m"
                  description="Trigger"
                  isLoading={!trigger}
                />
              </EuiPanel>
            </EuiFlexItem>
            <EuiFlexItem>
              <EuiPanel>
                <EuiStat
                  title={`${Math.round(sizes.first)}%`}
                  titleSize="m"
                  description="First panel"
                  isLoading={!trigger}
                />
              </EuiPanel>
            </EuiFlexItem>
            <EuiFlexItem>
              <EuiPanel>
                <EuiStat
                  title={`${Math.round(sizes.second)}%`}
                  titleSize="m"
                  description="Second panel"
                  isLoading={!trigger}
                />
              </EuiPanel>
            </EuiFlexItem>
          </EuiFlexGroup>
        </EuiFlexItem>
        <EuiFlexItem>
          <EuiResizableContainer
            style={{ height: '150px' }}
            onPanelWidthChange={(newSizes) =>
              setSizes((prevSizes) => ({ ...prevSizes, ...newSizes }))
            }
            onResizeStart={(resizeTrigger) => setTrigger(resizeTrigger)}
            onResizeEnd={() => setTrigger(undefined)}
          >
            {(EuiResizablePanel, EuiResizableButton) => (
              <>
                <EuiResizablePanel
                  id="first"
                  size={sizes.first}
                  minSize="30%"
                  tabIndex={0}
                >
                  <EuiText>
                    <p>First panel</p>
                  </EuiText>
                </EuiResizablePanel>

                <EuiResizableButton />

                <EuiResizablePanel
                  id="second"
                  size={sizes.second}
                  minSize="30%"
                  tabIndex={0}
                >
                  <EuiText>
                    <p>Second panel</p>
                  </EuiText>
                </EuiResizablePanel>
              </>
            )}
          </EuiResizableContainer>
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ResponsiveDirection: Story = {
  render: function Render(_args: EuiResizableContainerProps) {
    const isMobile = useIsWithinBreakpoints(['xs', 's']);

    return (
      <EuiResizableContainer
        direction={isMobile ? 'vertical' : 'horizontal'}
        style={{ height: '300px' }}
      >
        {(EuiResizablePanel, EuiResizableButton) => (
          <>
            <EuiResizablePanel
              mode="collapsible"
              initialSize={30}
              minSize="10%"
            >
              <EuiText size="s">
                <p>Collapsible panel</p>
              </EuiText>
            </EuiResizablePanel>

            <EuiResizableButton />

            <EuiResizablePanel mode="main" initialSize={70} minSize="50px">
              <EuiText>
                <p>Resize the window to change the direction.</p>
              </EuiText>
            </EuiResizablePanel>
          </>
        )}
      </EuiResizableContainer>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CollapseButtonOptions: Story = {
  render: (_args: EuiResizableContainerProps) => (
    <EuiResizableContainer style={{ height: '250px' }}>
      {(EuiResizablePanel, EuiResizableButton) => (
        <>
          <EuiResizablePanel
            mode={['collapsible', { position: 'top' }]}
            initialSize={20}
            minSize="10%"
          >
            <EuiText size="s">
              <p>Toggle at the top</p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton alignIndicator="start" />

          <EuiResizablePanel mode="main" initialSize={60} minSize="20%">
            <EuiText>
              <p>Main panel</p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton alignIndicator="end" />

          <EuiResizablePanel
            mode={['collapsible', { position: 'bottom' }]}
            initialSize={20}
            minSize="10%"
          >
            <EuiText size="s">
              <p>Toggle at the bottom</p>
            </EuiText>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};

export const ExternalCollapseControl: Story = {
  render: (_args: EuiResizableContainerProps) => (
    <EuiResizableContainer style={{ height: '200px' }}>
      {(EuiResizablePanel, EuiResizableButton, { togglePanel }) => (
        <>
          <EuiResizablePanel id="panel1" initialSize={50} minSize="10%">
            <EuiPanel paddingSize="l" style={{ height: '100%' }}>
              <EuiButton
                size="s"
                onClick={() => togglePanel?.('panel2', { direction: 'right' })}
              >
                Toggle panel 2
              </EuiButton>
            </EuiPanel>
          </EuiResizablePanel>

          <EuiResizableButton />

          <EuiResizablePanel id="panel2" initialSize={50} minSize="10%">
            <EuiPanel paddingSize="l" style={{ height: '100%' }}>
              <EuiText size="s">
                <p>Panel 2</p>
              </EuiText>
            </EuiPanel>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};

export const CustomCollapseButton: Story = {
  render: (_args: EuiResizableContainerProps) => (
    <EuiResizableContainer style={{ height: '200px' }}>
      {(EuiResizablePanel, EuiResizableButton, { togglePanel }) => (
        <>
          <EuiResizablePanel id="panel1" initialSize={60} minSize="10%">
            <EuiPanel paddingSize="l" style={{ height: '100%' }}>
              <EuiTitle>
                <p>Panel 1</p>
              </EuiTitle>
            </EuiPanel>
          </EuiResizablePanel>

          <EuiResizableButton />

          <EuiResizablePanel
            id="panel2"
            mode={['custom', { position: 'top' }]}
            initialSize={40}
            minSize="10%"
          >
            <EuiPanel paddingSize="l" style={{ height: '100%' }}>
              <EuiFlexGroup justifyContent="spaceBetween" alignItems="center">
                <EuiFlexItem>
                  <EuiTitle>
                    <p>Panel 2</p>
                  </EuiTitle>
                </EuiFlexItem>
                <EuiFlexItem grow={false}>
                  <EuiToolTip
                    content="Collapse panel 2"
                    disableScreenReaderOutput
                  >
                    <EuiButtonIcon
                      color="text"
                      aria-label="Collapse panel 2"
                      iconType="transitionRightOut"
                      onClick={() =>
                        togglePanel?.('panel2', { direction: 'right' })
                      }
                    />
                  </EuiToolTip>
                </EuiFlexItem>
              </EuiFlexGroup>
            </EuiPanel>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};

export const BorderIndicator: Story = {
  render: (_args: EuiResizableContainerProps) => (
    <EuiResizableContainer style={{ height: '200px' }}>
      {(EuiResizablePanel, EuiResizableButton) => (
        <>
          <EuiResizablePanel initialSize={50} minSize="50px" tabIndex={0}>
            <EuiText>
              <p>First panel</p>
            </EuiText>
          </EuiResizablePanel>

          <EuiResizableButton indicator="border" />

          <EuiResizablePanel initialSize={50} minSize="50px" tabIndex={0}>
            <EuiText>
              <p>Second panel</p>
            </EuiText>
          </EuiResizablePanel>
        </>
      )}
    </EuiResizableContainer>
  ),
  parameters: { vrt: { skip: true } },
};
