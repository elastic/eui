/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState, useCallback, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../../.storybook/utils';

import { EuiButton } from '../../button';
import { EuiSpacer } from '../../spacer';
import { EuiText } from '../../text';
import { EuiFormRow } from '../form_row';

import {
  EuiFilePicker,
  EuiFilePickerProps,
  EuiFilePickerRef,
} from './file_picker';

const meta: Meta<EuiFilePickerProps> = {
  title: 'Forms/EuiFilePicker',
  component: EuiFilePicker,
  args: {
    initialPromptText: 'Select or drag and drop a file',
    compressed: false,
    display: 'large',
    // set up for easier testing/QA
    disabled: false,
    fullWidth: false,
    isInvalid: false,
    isLoading: false,
    multiple: false,
    id: '',
    name: '',
  },
  argTypes: {
    display: { control: 'select', options: ['default', 'large'] },
    initialPromptText: { control: 'text' },
    multiple: { control: 'boolean' },
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiFilePickerProps>;

export const Playground: Story = {};

export const NonLargeDisplay: Story = {
  args: { display: 'default' },
};

/**
 * Demonstrates using the `files` prop to maintain file picker state.
 * This is useful for multi-step forms where the component may unmount
 * and remount while the file data is stored in context/state.
 */
export const ControlledWithFiles: Story = {
  parameters: {
    controls: {
      include: ['files', 'multiple', 'disabled'],
    },
  },
  render: function Render(args) {
    const [storedFiles, setStoredFiles] = useState<File[] | null>(null);
    const [showPicker, setShowPicker] = useState(true);

    const handleChange = useCallback((files: FileList | null) => {
      setStoredFiles(files ? Array.from(files) : null);
    }, []);

    return (
      <div>
        <EuiText>
          <p>Toggle the button to simulate unmount/remount.</p>
        </EuiText>
        <EuiSpacer size="s" />
        <EuiButton onClick={() => setShowPicker(!showPicker)}>
          {showPicker ? 'Hide' : 'Show'} Picker
        </EuiButton>
        <EuiSpacer size="s" />
        {showPicker && (
          <EuiFilePicker
            {...args}
            files={storedFiles}
            onChange={handleChange}
            initialPromptText="Select a file"
          />
        )}
        {storedFiles && storedFiles.length > 0 && (
          <>
            <EuiSpacer size="s" />
            <EuiText>
              <p>Stored files: {storedFiles.map((f) => f.name).join(', ')}</p>
            </EuiText>
          </>
        )}
      </div>
    );
  },
};

export const RemoveFiles: Story = {
  render: function Render() {
    const filePickerRef = useRef<EuiFilePickerRef>(null);
    const [hasFiles, setHasFiles] = useState(false);

    return (
      <>
        <EuiFilePicker
          aria-label="Use aria labels when no actual label is in use"
          multiple
          onChange={(files) => setHasFiles(!!files && files.length > 0)}
          ref={filePickerRef}
        />
        <EuiSpacer />
        <EuiButton
          color="danger"
          disabled={!hasFiles}
          iconType="trash"
          onClick={() => filePickerRef.current?.removeFiles()}
        >
          Remove files
        </EuiButton>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SelectedFileList: Story = {
  render: function Render() {
    const [files, setFiles] = useState<File[]>([]);

    return (
      <>
        <EuiFilePicker
          aria-label="Use aria labels when no actual label is in use"
          initialPromptText="Select or drag and drop multiple files"
          multiple
          onChange={(fileList) =>
            setFiles(fileList ? Array.from(fileList) : [])
          }
        />
        <EuiSpacer />
        <EuiText size="s">
          {files.length > 0 ? (
            <ul>
              {files.map((file, index) => (
                <li key={index}>
                  <strong>{file.name}</strong> ({file.size} bytes)
                </li>
              ))}
            </ul>
          ) : (
            <p>Add some files to see them listed here.</p>
          )}
        </EuiText>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithLabel: Story = {
  render: (_args: EuiFilePickerProps) => (
    <EuiFormRow label="Upload a report">
      <EuiFilePicker initialPromptText="Select or drag and drop a file" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const KeepSelection: Story = {
  render: function Render(_args: EuiFilePickerProps) {
    const [files, setFiles] = useState<File[] | null>(null);
    const [showPicker, setShowPicker] = useState(true);

    return (
      <>
        <EuiButton size="s" onClick={() => setShowPicker(!showPicker)}>
          {showPicker ? 'Hide' : 'Show'} picker
        </EuiButton>
        <EuiSpacer size="s" />
        {showPicker && (
          <EuiFilePicker
            aria-label="Select a file"
            files={files}
            onChange={(fileList) =>
              setFiles(fileList ? Array.from(fileList) : null)
            }
          />
        )}
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};
