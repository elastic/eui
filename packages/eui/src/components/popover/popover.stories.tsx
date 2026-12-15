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

import {
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../.storybook/utils';
import { within } from '../../../.storybook/test';
import { playDecorator } from '../../../.storybook/vrt';
import { EuiButton } from '../button';
import { EuiFlexGroup } from '../flex';
import { EuiText } from '../text';

import { EuiPopoverTitle } from './popover_title';
import { EuiPopoverFooter } from './popover_footer';
import { EuiPopover, EuiPopoverProps } from './popover';
import { EuiFieldText } from '../form';
import { EuiConfirmModal } from '../modal';
import { EuiPanel } from '../panel';
import { EuiSpacer } from '../spacer';

const meta: Meta<EuiPopoverProps> = {
  title: 'Layout/EuiPopover/EuiPopover',
  component: EuiPopover,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    isOpen: false,
    ownFocus: true,
    panelPaddingSize: 'm',
    buffer: 16,
    hasArrow: false,
    anchorPosition: 'downLeft',
    display: 'inline-block',
    repositionToCrossAxis: true,
    repositionOnScroll: false,
    // adding defaults for quicker/easier QA
    arrowChildren: '',
    attachToAnchor: false,
    panelClassName: '',
    popoverScreenReaderText: '',
  },
  argTypes: {
    buffer: { control: 'number' }, // For ease of QA
  },
};
disableStorybookControls(meta, ['panelRef', 'popoverRef', 'closePopover']);

export default meta;
type Story = StoryObj<EuiPopoverProps>;

export const Playground: Story = {
  args: {
    children: 'This is a popover',
    button: 'popover trigger',
    isOpen: true,
  },
  render: (args) => <StatefulPopover {...args} />,
  play: playDecorator(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvas.waitForEuiPopoverVisible('.euiPopover');
  }),
};
enableFunctionToggleControls(Playground, ['onPositionChange']);

const StatefulPopover = ({
  button,
  closePopover,
  isOpen: _isOpen,
  hasArrow,
  'data-test-subj': dataTestSubj,
  ...rest
}: EuiPopoverProps) => {
  const [isOpen, setOpen] = useState(_isOpen);

  useEffect(() => {
    setOpen(_isOpen);
  }, [_isOpen]);

  // ensure hasArrow control updates are applied without manually closing the popover
  useEffect(() => {
    if (_isOpen) {
      setOpen(false);

      setTimeout(() => {
        setOpen(_isOpen);
      }, 25);
    }
    // we don't want to trigger this on _isOpen change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasArrow]);

  const handleOnClose = () => {
    setOpen(false);
    closePopover?.();
  };

  const trigger = (
    <EuiButton data-test-subj={dataTestSubj} onClick={() => setOpen(!isOpen)}>
      {button || 'trigger'}
    </EuiButton>
  );

  return (
    <EuiFlexGroup
      alignItems="center"
      justifyContent="center"
      css={css`
        block-size: 100vh;
      `}
    >
      <EuiPopover
        isOpen={isOpen}
        button={trigger}
        closePopover={handleOnClose}
        hasArrow={hasArrow}
        {...rest}
      />
    </EuiFlexGroup>
  );
};

export const PanelPaddingSize: Story = {
  parameters: {
    controls: { include: ['panelPaddingSize'] },
  },
  args: {
    children: (
      <>
        <EuiPopoverTitle>Popover title</EuiPopoverTitle>
        <EuiText>
          Panel padding size will cascade down to its child{' '}
          <strong>EuiPopoverTitle</strong> and <strong>EuiPopoverFooter</strong>
        </EuiText>
        <EuiPopoverFooter>Popover footer</EuiPopoverFooter>
      </>
    ),
    button: 'popover trigger',
    isOpen: true,
  },
  render: (args) => <StatefulPopover {...args} />,
};

export const HighContrastMode: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    children: (
      <>
        <EuiPopoverTitle>Popover title</EuiPopoverTitle>
        High contrast mode
        {/* Move the initialFocus so the popover border shows up more plainly in the screenshot */}
        <button id="focus" />
      </>
    ),
    panelPaddingSize: 's',
    anchorPosition: 'upCenter',
    button: 'popover trigger',
    isOpen: true,
    initialFocus: '#focus',
  },
  render: (args) => <StatefulPopover {...args} />,
};

export const Footer: Story = {
  render: function Render(_args: EuiPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <EuiPopover
        aria-label="Example popover"
        button={<EuiButton onClick={() => setIsOpen(!isOpen)}>Open</EuiButton>}
        closePopover={() => setIsOpen(false)}
        isOpen={isOpen}
      >
        <EuiPopoverTitle>Popover title</EuiPopoverTitle>
        <EuiText style={{ width: 240 }}>
          <p>Popover content</p>
        </EuiText>
        <EuiPopoverFooter>
          <EuiText size="xs">Footer caption</EuiText>
        </EuiPopoverFooter>
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const InitialFocus: Story = {
  render: function Render(_args: EuiPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <EuiPopover
        aria-label="Example popover"
        button={<EuiButton onClick={() => setIsOpen(!isOpen)}>Open</EuiButton>}
        closePopover={() => setIsOpen(false)}
        initialFocus="#popover-search-field"
        isOpen={isOpen}
      >
        <EuiFieldText
          aria-label="Search"
          id="popover-search-field"
          placeholder="Search"
          style={{ width: 240 }}
        />
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const OutsideClick: Story = {
  render: function Render(_args: EuiPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isModalVisible, setIsModalVisible] = useState(false);

    return (
      <>
        <EuiPopover
          aria-label="Example popover"
          button={
            <EuiButton onClick={() => setIsOpen(!isOpen)}>Open</EuiButton>
          }
          closePopover={() => setIsOpen(false)}
          focusTrapProps={{
            clickOutsideDisables: false,
            onClickOutside: () => setIsModalVisible(true),
          }}
          isOpen={isOpen}
        >
          <EuiText style={{ width: 240 }}>
            <p>Clicking outside this popover shows a confirm modal.</p>
          </EuiText>
        </EuiPopover>
        {isModalVisible && (
          <EuiConfirmModal
            aria-label="Confirm closing the popover"
            cancelButtonText="No, keep it open"
            confirmButtonText="Yes, close it"
            defaultFocusedButton="cancel"
            onCancel={() => setIsModalVisible(false)}
            onConfirm={() => {
              setIsModalVisible(false);
              setIsOpen(false);
            }}
            title="You have unsaved work"
          >
            <p>Are you sure you want to close the popover?</p>
          </EuiConfirmModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Container: Story = {
  render: function Render(_args: EuiPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [panelRef, setPanelRef] = useState<HTMLDivElement | null>(null);

    return (
      <EuiPanel panelRef={setPanelRef}>
        <EuiPopover
          aria-label="Example popover"
          button={
            <EuiButton
              onClick={() => setIsOpen(!isOpen)}
              style={{ position: 'relative', left: 50 }}
            >
              Open
            </EuiButton>
          }
          closePopover={() => setIsOpen(false)}
          container={panelRef ?? undefined}
          isOpen={isOpen}
        >
          <EuiText style={{ width: 240 }}>
            <p>This popover stays inside the panel.</p>
          </EuiText>
        </EuiPopover>
        <EuiSpacer size="xxl" />
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Basic: Story = {
  args: { anchorPosition: 'downLeft', panelPaddingSize: 'm' },
  argTypes: {
    anchorPosition: {
      control: 'select',
      options: [
        'upCenter',
        'downLeft',
        'downCenter',
        'downRight',
        'leftCenter',
        'rightCenter',
      ],
    },
    panelPaddingSize: {
      control: 'select',
      options: ['none', 's', 'm', 'l'],
    },
  },
  render: function Render({
    anchorPosition,
    panelPaddingSize,
  }: EuiPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <EuiPopover
        anchorPosition={anchorPosition}
        aria-label="Example popover"
        button={<EuiButton onClick={() => setIsOpen(!isOpen)}>Open</EuiButton>}
        closePopover={() => setIsOpen(false)}
        isOpen={isOpen}
        panelPaddingSize={panelPaddingSize}
      >
        <EuiPopoverTitle>Popover title</EuiPopoverTitle>
        <EuiText style={{ width: 240 }}>
          <p>Popover content</p>
        </EuiText>
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const BlockDisplay: Story = {
  render: function Render(_args: EuiPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <EuiPopover
        aria-label="Example popover"
        button={
          <EuiButton fullWidth onClick={() => setIsOpen(!isOpen)}>
            Open
          </EuiButton>
        }
        closePopover={() => setIsOpen(false)}
        display="block"
        isOpen={isOpen}
      >
        <EuiText style={{ width: 240 }}>
          <p>Popover content</p>
        </EuiText>
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithoutFocusTrap: Story = {
  render: function Render(_args: EuiPopoverProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <EuiPopover
        aria-label="Example popover"
        button={<EuiButton onClick={() => setIsOpen(!isOpen)}>Open</EuiButton>}
        closePopover={() => setIsOpen(false)}
        isOpen={isOpen}
        ownFocus={false}
      >
        <EuiText style={{ width: 240 }}>
          <p>Popover content</p>
        </EuiText>
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};
