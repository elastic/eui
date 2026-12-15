/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite';
import { css } from '@emotion/react';

import {
  hideStorybookControls,
  enableFunctionToggleControls,
} from '../../../../../.storybook/utils';

import { EuiFieldText } from '../../field_text';
import { EuiNotificationBadge } from '../../../badge';
import {
  EuiFormAppend,
  EuiFormPrepend,
  type EuiFormPrependProps,
} from './form_append_prepend';

const meta: Meta<EuiFormPrependProps> = {
  title: 'Forms/EuiForm/EuiFormControlLayout/Subcomponents/EuiFormPrepend',
  component: EuiFormPrepend,
  argTypes: {
    label: { control: 'text' },
    iconLeft: { control: 'text' },
    iconRight: { control: 'text' },
    children: {
      control: 'radio',
      options: [undefined, 'badge', 'text'],
      mapping: {
        badge: <EuiNotificationBadge>1</EuiNotificationBadge>,
        text: 'Content',
        undefined: undefined,
      },
    },
  },
  args: {
    inputId: '',
    element: 'div',
    compressed: false,
    label: '',
    iconLeft: '',
    iconRight: '',
    children: undefined,
    // @ts-expect-error - ignore exclusive union
    isDisabled: false,
  },
};
hideStorybookControls(meta, ['aria-label']);
enableFunctionToggleControls(meta, ['onClick']);

export default meta;
type Story = StoryObj<EuiFormPrependProps>;

export const Playground: Story = {
  args: {
    label: 'Prepend',
    // @ts-expect-error - onClick is optional but the toggle is enabled
    onClick: false,
  },
  render: ({ compressed, inputId, ...args }: EuiFormPrependProps) => {
    const textFieldProps = {
      compressed,
      id: inputId,
    };

    return (
      <EuiFieldText
        {...textFieldProps}
        prepend={<EuiFormPrepend compressed={compressed} {...args} />}
      />
    );
  },
};

export const ForcedTruncation: Story = {
  tags: ['vrt-only'],
  decorators: [
    (Story: StoryFn) => (
      <div
        css={css`
          max-inline-size: 175px;
        `}
      >
        <Story />
      </div>
    ),
  ],
  args: {
    label: 'Long Prepend label',
    // @ts-expect-error - onClick is optional but the toggle is enabled
    onClick: true,
  },
  render: ({ compressed, inputId, ...args }: EuiFormPrependProps) => {
    const textFieldProps = {
      compressed,
      id: inputId,
    };

    return (
      <EuiFieldText
        {...textFieldProps}
        prepend={<EuiFormPrepend compressed={compressed} {...args} />}
      />
    );
  },
};

export const Basic: Story = {
  args: { compressed: false, label: 'https://' },
  argTypes: {
    compressed: { control: 'boolean' },
    label: { control: 'text' },
  },
  render: ({ compressed, label }: EuiFormPrependProps) => (
    <EuiFieldText
      compressed={compressed}
      id="docs-prepend"
      placeholder="Text field"
      prepend={<EuiFormPrepend compressed={compressed} label={label} />}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithIconsAndBadge: Story = {
  render: () => (
    <EuiFieldText
      prepend={
        <EuiFormPrepend
          iconLeft="calendar"
          iconRight="arrowDown"
          label="Starts"
        >
          <EuiNotificationBadge>1</EuiNotificationBadge>
        </EuiFormPrepend>
      }
      aria-label="Field with prepend content"
      placeholder="Text field"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const AsButton: Story = {
  render: () => (
    <EuiFieldText
      prepend={
        <EuiFormPrepend
          element="button"
          iconRight="copy"
          label="Copy"
          onClick={() => {}}
        />
      }
      aria-label="Field with a prepend button"
      placeholder="Text field"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const UnlinkedLabel: Story = {
  render: () => (
    <EuiFieldText
      append={<EuiFormAppend inputId="" label="Unlinked" />}
      id="linked-field"
      placeholder="Click the linked label to focus the field"
      prepend={<EuiFormPrepend label="Linked" />}
    />
  ),
  parameters: { vrt: { skip: true } },
};
