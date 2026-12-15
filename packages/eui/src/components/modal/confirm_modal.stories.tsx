/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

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
import React, { useState } from 'react';
import { EXTENDED_BUTTON_COLORS } from '../../global_styling';
import { EuiButton, EuiButtonEmpty } from '../button';
import { EuiFieldText, EuiFormRow } from '../form';
import { EuiPanel } from '../panel';
import { EuiText } from '../text';
import { EuiModalHeader } from './modal_header';
import { EuiModalHeaderTitle } from './modal_header_title';
import { EuiModalBody } from './modal_body';
import { EuiModalFooter } from './modal_footer';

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

export const Basic: Story = {
  args: {
    buttonColor: 'danger',
    confirmButtonDisabled: false,
    isLoading: false,
  },
  argTypes: {
    buttonColor: { control: 'select', options: EXTENDED_BUTTON_COLORS },
    confirmButtonDisabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
  render: function Render({
    buttonColor,
    confirmButtonDisabled,
    isLoading,
  }: EuiConfirmModalProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Discard changes</EuiButton>
        {isOpen && (
          <EuiConfirmModal
            aria-labelledby="confirmModalTitleId"
            buttonColor={buttonColor}
            cancelButtonText="Keep editing"
            confirmButtonDisabled={confirmButtonDisabled}
            confirmButtonText="Discard changes"
            defaultFocusedButton="confirm"
            isLoading={isLoading}
            onCancel={() => setIsOpen(false)}
            onConfirm={() => setIsOpen(false)}
            title="Discard dashboard changes?"
            titleProps={{ id: 'confirmModalTitleId' }}
          >
            <p>You will lose all unsaved changes made to this dashboard.</p>
          </EuiConfirmModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const TypeToConfirm: Story = {
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    const [value, setValue] = useState('');

    return (
      <>
        <EuiButton color="danger" onClick={() => setIsOpen(true)}>
          Delete dashboard
        </EuiButton>
        {isOpen && (
          <EuiConfirmModal
            aria-labelledby="confirmModalTypeTitleId"
            buttonColor="danger"
            cancelButtonText="Cancel"
            confirmButtonDisabled={value.toLowerCase() !== 'delete'}
            confirmButtonText="Delete"
            onCancel={() => setIsOpen(false)}
            onConfirm={() => setIsOpen(false)}
            title="Delete this dashboard?"
            titleProps={{ id: 'confirmModalTypeTitleId' }}
          >
            <EuiFormRow label="Type the word 'delete' to confirm">
              <EuiFieldText
                value={value}
                onChange={(event) => setValue(event.target.value)}
              />
            </EuiFormRow>
          </EuiConfirmModal>
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithoutBody: Story = {
  render: function Render(_args: EuiConfirmModalProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <EuiButton onClick={() => setIsOpen(true)}>Remove</EuiButton>
        {isOpen && (
          <EuiConfirmModal
            aria-labelledby="withoutBodyTitleId"
            cancelButtonText="Cancel"
            confirmButtonText="Remove"
            onCancel={() => setIsOpen(false)}
            onConfirm={() => setIsOpen(false)}
            title="Remove index pattern?"
            titleProps={{ id: 'withoutBodyTitleId' }}
          />
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RefreshFieldListConfirmation: Story = {
  render: (_args: EuiConfirmModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Refresh field list?</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiText>
          <p>This action resets the popularity counter of each field.</p>
        </EuiText>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        <EuiButton fill>Refresh</EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const VagueRefreshConfirmation: Story = {
  render: (_args: EuiConfirmModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>
          Are you sure you want to refresh this field list?
        </EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiText>
          <p>This action resets the popularity counter of each field.</p>
        </EuiText>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>No</EuiButtonEmpty>
        <EuiButton fill>Yes</EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const DeleteSinglePipeline: Story = {
  render: (_args: EuiConfirmModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Delete pipeline 'MyPipeline'?</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiText>
          <p>You can't recover deleted data.</p>
        </EuiText>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        <EuiButton color="danger" fill>
          Delete
        </EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const DeleteMultiplePipelines: Story = {
  render: (_args: EuiConfirmModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Delete 6 pipelines?</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiText>
          <p>You can't recover deleted data.</p>
        </EuiText>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        <EuiButton color="danger" fill>
          Delete
        </EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const RemoveIndexPatternWithoutBody: Story = {
  render: (_args: EuiConfirmModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Remove index pattern?</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalFooter>
        <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        <EuiButton color="danger" fill>
          Remove
        </EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};

export const RemoveIndexPatternRepeatedBody: Story = {
  render: (_args: EuiConfirmModalProps) => (
    <EuiPanel
      paddingSize="none"
      style={{ maxWidth: 400, transform: 'scale(.75)' }}
    >
      <EuiModalHeader>
        <EuiModalHeaderTitle>Remove index pattern?</EuiModalHeaderTitle>
      </EuiModalHeader>
      <EuiModalBody>
        <EuiText>
          <p>This action removes your index pattern.</p>
        </EuiText>
      </EuiModalBody>
      <EuiModalFooter>
        <EuiButtonEmpty>Cancel</EuiButtonEmpty>
        <EuiButton color="danger" fill>
          Remove
        </EuiButton>
      </EuiModalFooter>
    </EuiPanel>
  ),
  parameters: { vrt: { skip: true } },
};
