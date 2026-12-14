/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../.storybook/utils';
import { VRT_SELECTORS } from '../../../.storybook/vrt';
import { EuiButton } from '../button';
import {
  EuiGlobalToastList,
  EuiGlobalToastListProps,
  SIDES,
  Toast,
} from './global_toast_list';

const meta: Meta<EuiGlobalToastListProps> = {
  title: 'Display/EuiToast/EuiGlobalToastList/EuiGlobalToastList',
  component: EuiGlobalToastList,
  argTypes: {
    role: { control: { type: 'select' }, options: ['log', 'alert'] },
    showClearAllButtonAt: { control: { type: 'number', min: 0 } },
  },
  args: {
    role: 'log',
    side: 'right',
    showClearAllButtonAt: 3,
    // stub for testing/QA
    dismissToast: () => {},
    showNotificationBadge: false,
  },
  parameters: {
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
};
enableFunctionToggleControls(meta, ['onClearAllToasts']);

export default meta;

const staticToasts: Toast[] = [
  {
    id: 'static-toast-1',
    title: 'Hello from Toast!',
    text: 'toast message',
    color: 'success' as const,
  },
  {
    id: 'static-toast-2',
    title: 'Warning from Toast!',
    text: 'toast message',
    color: 'warning' as const,
    iconType: 'warning',
  },
];
type Story = StoryObj<EuiGlobalToastListProps>;

export const Playground: Story = {
  args: {
    toasts: [staticToasts[0]],
    toastLifeTimeMs: 15000,
  },
  render: (args) => <StatefulGlobalToastList {...args} />,
};

export const Documentation: Story = {
  args: {
    showNotificationBadge: true,
    side: 'right',
  },
  argTypes: {
    showNotificationBadge: { control: 'boolean' },
    side: { control: 'select', options: SIDES },
  },
  render: ({ showNotificationBadge, side }: EuiGlobalToastListProps) => (
    <EuiGlobalToastList
      dismissToast={() => {}}
      showNotificationBadge={showNotificationBadge}
      side={side}
      toastLifeTimeMs={600000}
      toasts={[
        {
          id: 'toast-1',
          title: 'Report created',
          color: 'success',
          text: 'Your export has finished processing.',
        },
      ]}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const DocumentationState: Story = {
  render: function Render() {
    const [toasts, setToasts] = useState<Toast[]>([]);
    const [toastCount, setToastCount] = useState(0);

    const addToast = () => {
      setToasts((prevToasts) => [
        ...prevToasts,
        {
          id: `toast-${toastCount}`,
          title: `Report ${toastCount + 1} created`,
          color: 'success',
          text: 'Your export has finished processing.',
        },
      ]);
      setToastCount(toastCount + 1);
    };

    return (
      <>
        <EuiButton onClick={addToast}>Add toast</EuiButton>
        <EuiGlobalToastList
          dismissToast={(toast) =>
            setToasts((prevToasts) =>
              prevToasts.filter((prevToast) => prevToast.id !== toast.id)
            )
          }
          onClearAllToasts={() => setToasts([])}
          toastLifeTimeMs={600000}
          toasts={toasts}
        />
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

let toastId = 0;

const StatefulGlobalToastList = ({
  toasts,
  dismissToast,
  ...rest
}: EuiGlobalToastListProps) => {
  const [_toasts, setToasts] = useState<Toast[]>(toasts ?? []);

  const handleAddToast = () => {
    const randomToast = {
      ...staticToasts[Math.floor(Math.random() * staticToasts.length)],
      id: `toast-${toastId}`,
    };

    toastId += 1;
    setToasts((prevToasts) => [...prevToasts, randomToast]);
  };

  const handleRemoveToast = (removedToast: Toast) => {
    setToasts((prevToasts) =>
      prevToasts.filter((toast) => toast.id !== removedToast.id)
    );
  };

  return (
    <>
      <EuiButton onClick={handleAddToast}>Add toast</EuiButton>
      <EuiGlobalToastList
        toasts={_toasts}
        dismissToast={handleRemoveToast}
        {...rest}
      />
    </>
  );
};
