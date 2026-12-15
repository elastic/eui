/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EuiPanel } from '../panel';

import {
  EuiResizableButton,
  EuiResizableButtonProps,
} from './resizable_button';

const meta: Meta<EuiResizableButtonProps> = {
  title: 'Layout/EuiResizableContainer/Subcomponents/EuiResizableButton',
  component: EuiResizableButton,
  argTypes: {
    accountForScrollbars: {
      options: [undefined, 'both', 'before', 'after'],
    },
  },
  args: {
    // Component defaults
    indicator: 'handle',
    alignIndicator: 'center',
    disabled: false,
    isHorizontal: false,
  },
};

export default meta;
type Story = StoryObj<EuiResizableButtonProps>;

export const Playground: Story = {
  render: (args) => (
    <EuiPanel
      style={{ blockSize: 200, inlineSize: 200, position: 'relative' }}
      borderRadius="none"
    >
      <EuiResizableButton
        style={{ position: 'absolute', top: 0, left: 0 }}
        {...args}
      />
    </EuiPanel>
  ),
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  render: () => (
    <div style={{ padding: 20, inlineSize: 240 }}>
      <EuiPanel
        style={{ blockSize: 200, inlineSize: 200, position: 'relative' }}
        borderRadius="none"
      >
        <EuiResizableButton
          isHorizontal={true}
          style={{ position: 'absolute', top: 0, right: 0 }}
          // screenshot the focus thicker border state without the keyboard outline focus
          css={{ outline: 'none !important' }}
          autoFocus
        />
      </EuiPanel>
    </div>
  ),
};

export const CustomResizeLogic: Story = {
  render: function Render(_args: EuiResizableButtonProps) {
    const MIN_WIDTH = 100;
    const KEYBOARD_STEP = 10;
    const [width, setWidth] = useState(250);

    const onMouseDown = (event: React.MouseEvent) => {
      const startX = event.pageX;
      const startWidth = width;
      const onMouseMove = (moveEvent: MouseEvent) =>
        setWidth(Math.max(startWidth + moveEvent.pageX - startX, MIN_WIDTH));
      const onMouseUp = () => {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
      };
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
    };

    const onKeyDown = (event: React.KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setWidth((prev) => prev + KEYBOARD_STEP);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setWidth((prev) => Math.max(prev - KEYBOARD_STEP, MIN_WIDTH));
      }
    };

    return (
      <EuiPanel
        paddingSize="s"
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          blockSize: 150,
          inlineSize: width,
          maxInlineSize: '100%',
        }}
      >
        <EuiResizableButton
          isHorizontal
          onMouseDown={onMouseDown}
          onKeyDown={onKeyDown}
        />
      </EuiPanel>
    );
  },
  parameters: { vrt: { skip: true } },
};
