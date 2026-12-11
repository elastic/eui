/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { moveStorybookControlsToCategory } from '../../../.storybook/utils';
import { BUTTON_COLORS } from '../../global_styling/mixins/_button';
import {
  CANCEL_BUTTON,
  CONFIRM_BUTTON,
  EuiConfirmModal,
  EuiConfirmModalProps,
} from './confirm_modal';
import { VRT_SELECTORS } from '../../../.storybook/vrt';

const meta: Meta<EuiConfirmModalProps> = {
  title: 'Layout/EuiConfirmModal',
  component: EuiConfirmModal,
  argTypes: {
    // TODO: the `maxWidth` prop takes many different types (bool, string, number)
    title: { control: { type: 'text' } },
    confirmButtonText: { control: { type: 'text' } },
    cancelButtonText: { control: { type: 'text' } },
    defaultFocusedButton: {
      control: { type: 'radio' },
      options: [undefined, CONFIRM_BUTTON, CANCEL_BUTTON],
    },
    buttonColor: { control: { type: 'select' }, options: BUTTON_COLORS },
  },
  args: {
    buttonColor: 'primary',
    role: 'alertdialog',
    maxWidth: true,
  },
  parameters: {
    vrt: {
      // Modal is rendered in a portal
      selector: VRT_SELECTORS.portal,
    },
  },
};
moveStorybookControlsToCategory(
  meta,
  ['role', 'maxWidth', 'initialFocus'],
  'EuiModal props'
);

export default meta;
type Story = StoryObj<EuiConfirmModalProps>;

const onCancel = action('onCancel');
const onConfirm = action('onConfirm');

export const Playground: Story = {
  args: {
    title: 'Confirm modal title',
    children: 'Confirm modal content',
    confirmButtonText: 'Confirm',
    cancelButtonText: 'Cancel',
    onCancel,
    onConfirm,
  },
};

export const Documentation: Story = {
  render: (_args: EuiConfirmModalProps) => (
    <EuiConfirmModal
      aria-labelledby="confirmModalTitleId"
      title="Discard dashboard changes?"
      titleProps={{ id: 'confirmModalTitleId' }}
      onCancel={() => {}}
      onConfirm={() => {}}
      cancelButtonText="Keep editing"
      confirmButtonText="Discard changes"
      buttonColor="danger"
      defaultFocusedButton="confirm"
    >
      <p>You will lose all unsaved changes made to this dashboard.</p>
    </EuiConfirmModal>
  ),
  parameters: { vrt: { skip: true } },
};
