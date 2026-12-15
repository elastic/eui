/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  hideStorybookControls,
  enableFunctionToggleControls,
} from '../../../../../.storybook/utils';

import { EuiFieldText } from '../../field_text';
import { EuiNotificationBadge } from '../../../badge';
import {
  EuiFormAppend,
  EuiFormPrepend,
  type EuiFormAppendProps,
} from './form_append_prepend';
import { EuiSpacer } from '../../../spacer';
import { EuiPopover } from '../../../popover';
import { EuiToolTip } from '../../../tool_tip';

const meta: Meta<EuiFormAppendProps> = {
  title: 'Forms/EuiForm/EuiFormControlLayout/Subcomponents/EuiFormAppend',
  component: EuiFormAppend,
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
    isDisabled: { control: 'boolean' },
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
type Story = StoryObj<EuiFormAppendProps>;

export const Playground: Story = {
  args: {
    label: 'Append',
    // @ts-expect-error - onClick is optional but the toggle is enabled
    onClick: false,
  },
  render: ({ compressed, inputId, ...args }: EuiFormAppendProps) => {
    const textFieldProps = {
      compressed,
      id: inputId,
    };

    return (
      <EuiFieldText
        {...textFieldProps}
        append={<EuiFormAppend compressed={compressed} {...args} />}
      />
    );
  },
};

export const Basic: Story = {
  args: { compressed: false, label: 'px' },
  argTypes: {
    compressed: { control: 'boolean' },
    label: { control: 'text' },
  },
  render: ({ compressed, label }: EuiFormAppendProps) => (
    <EuiFieldText
      append={<EuiFormAppend compressed={compressed} label={label} />}
      compressed={compressed}
      id="docs-append"
      placeholder="Text field"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const WithTooltipAndPopover: Story = {
  render: function Render() {
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    return (
      <>
        <EuiFieldText
          append={
            <EuiToolTip content="Tooltip content">
              <EuiFormAppend
                element="button"
                label="Tooltip"
                onClick={() => {}}
              />
            </EuiToolTip>
          }
          aria-label="Field with a tooltip"
          placeholder="Text field"
        />
        <EuiSpacer />
        <EuiFieldText
          append={
            <EuiPopover
              aria-label="Popover example"
              button={
                <EuiFormAppend
                  element="button"
                  iconRight="chevronSingleDown"
                  label="Popover"
                  onClick={() => setIsPopoverOpen(!isPopoverOpen)}
                />
              }
              closePopover={() => setIsPopoverOpen(false)}
              isOpen={isPopoverOpen}
            >
              Popover content
            </EuiPopover>
          }
          aria-label="Field with a popover"
          placeholder="Text field"
        />
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithIconsAndBadge: Story = {
  render: () => (
    <EuiFieldText
      append={
        <EuiFormAppend iconLeft="calendar" iconRight="arrowDown" label="Unit">
          <EuiNotificationBadge>1</EuiNotificationBadge>
        </EuiFormAppend>
      }
      aria-label="Field with append content"
      placeholder="Text field"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const AsButton: Story = {
  render: () => (
    <EuiFieldText
      append={
        <EuiFormAppend
          element="button"
          iconRight="copy"
          label="Copy"
          onClick={() => {}}
        />
      }
      aria-label="Field with an append button"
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

export const CustomLabel: Story = {
  render: () => (
    <EuiFieldText
      aria-labelledby="custom-label"
      placeholder="Text field"
      prepend={<EuiFormPrepend id="custom-label" label="Custom label" />}
    />
  ),
  parameters: { vrt: { skip: true } },
};
