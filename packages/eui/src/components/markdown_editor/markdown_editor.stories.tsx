/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState, useCallback } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { EuiMarkdownEditor, EuiMarkdownEditorProps } from './markdown_editor';
import { MODE_EDITING, MODE_VIEWING } from './markdown_modes';
import { EuiButton } from '../button';
import { EuiMarkdownParseError } from './markdown_types';

const initialContent = `## Hello world!

Basic "GitHub flavored" markdown will work as you'd expect.

The editor also ships with some built in plugins. For example it can handle checkboxes. Notice how they toggle state even in the preview mode.

- [ ] Checkboxes
- [x] Can be filled
- [ ] Or empty

It can also handle emojis! :smile:

And it can render !{tooltip[tooltips like this](Look! I'm a very helpful tooltip content!)}

[link](link)
`;

const meta: Meta<EuiMarkdownEditorProps> = {
  title: 'Editors & Syntax/EuiMarkdownEditor',
  component: EuiMarkdownEditor,
  // Component defaults
  args: {
    height: 250,
    maxHeight: 500,
    autoExpandPreview: true,
    errors: [],
    initialViewMode: MODE_EDITING,
    dropHandlers: [],
  },
};

export default meta;
type Story = StoryObj<EuiMarkdownEditorProps>;

export const Playground: Story = {
  args: {
    value: initialContent,
  },
  render: (args: EuiMarkdownEditorProps) => (
    <StatefulMarkdownEditor {...args} />
  ),
};

export const ViewMode: Story = {
  args: {
    value: initialContent,
    initialViewMode: MODE_VIEWING,
  },
};

export const Errors: Story = {
  args: {
    value: initialContent,
    errors: ['An error happened.', 'Woops, another error happened.'],
  },
};

export const CustomToolbarContent: Story = {
  parameters: {
    controls: {
      include: ['toolbarProps'],
    },
  },
  args: {
    value: initialContent,
    toolbarProps: {
      right: (
        <EuiButton
          iconType="check"
          size="s"
          onClick={() => action('onClick')('Validated!')}
        >
          Validate
        </EuiButton>
      ),
    },
  },
};

export const NoPlugins: Story = {
  parameters: {
    controls: { include: ['value'] },
  },
  args: {
    value: initialContent,
    uiPlugins: [],
  },
};

export const DropZone: Story = {
  parameters: {
    controls: { include: ['dropHandlers', 'value'] },
    vrt: {
      // functional test story only
      skip: true,
    },
  },
  args: {
    value: initialContent,
    dropHandlers: [
      {
        supportedFiles: ['image/png', 'image/jpeg'],
        accepts: (type: string) => type.startsWith('image/'),
        getFormattingForItem: (file: File) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                text: `![${file.name}](${reader.result})`,
                config: { block: true },
              });
            reader.readAsDataURL(file);
          }),
      },
    ],
  },
  render: (args: EuiMarkdownEditorProps) => (
    <StatefulMarkdownEditor {...args} />
  ),
};

const StatefulMarkdownEditor = ({
  value: _value,
  onChange,
  ...rest
}: EuiMarkdownEditorProps) => {
  const [value, setValue] = useState(_value);

  useEffect(() => {
    setValue(_value);
  }, [_value]);

  return (
    <EuiMarkdownEditor
      {...rest}
      value={value}
      onChange={(v) => {
        setValue(v);
        onChange?.(v);
      }}
    />
  );
};

export const Basic: Story = {
  args: { height: 250 },
  argTypes: { height: { control: 'number' } },
  render: function Render({ height }: EuiMarkdownEditorProps) {
    const [value, setValue] = useState('## Hello world!');

    return (
      <EuiMarkdownEditor
        aria-label="Markdown editor"
        height={height}
        onChange={setValue}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ParseErrors: Story = {
  render: function Render() {
    const [value, setValue] = useState(
      '## Errors\n\nThe tooltip is empty and will error\n\n!{tooltip[]()}'
    );
    const [errors, setErrors] = useState<EuiMarkdownParseError[]>([]);
    const onParse = useCallback<NonNullable<EuiMarkdownEditorProps['onParse']>>(
      (error, { messages }) => setErrors(error ? [error] : messages),
      []
    );

    return (
      <EuiMarkdownEditor
        aria-label="Markdown editor with errors"
        errors={errors}
        height={250}
        onChange={setValue}
        onParse={onParse}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ReadOnly: Story = {
  args: { readOnly: true },
  argTypes: { readOnly: { control: 'boolean' } },
  render: function Render({ readOnly }: EuiMarkdownEditorProps) {
    const [value, setValue] = useState('## Sending your comment...');

    return (
      <EuiMarkdownEditor
        aria-label="Markdown editor"
        height={250}
        onChange={setValue}
        readOnly={readOnly}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomToolbar: Story = {
  render: function Render() {
    const [value, setValue] = useState('## Hello world!');

    return (
      <EuiMarkdownEditor
        aria-label="Markdown editor"
        height={250}
        onChange={setValue}
        toolbarProps={{
          right: (
            <EuiButton iconType="check" size="s">
              Validate
            </EuiButton>
          ),
        }}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const InitialViewMode: Story = {
  args: { initialViewMode: 'viewing' },
  argTypes: {
    initialViewMode: { control: 'select', options: ['editing', 'viewing'] },
  },
  render: function Render({ initialViewMode }: EuiMarkdownEditorProps) {
    const [value, setValue] = useState('## Hello world!');

    return (
      <EuiMarkdownEditor
        aria-label="Markdown editor"
        height={250}
        initialViewMode={initialViewMode}
        onChange={setValue}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DroppedImages: Story = {
  render: function Render() {
    const [value, setValue] = useState('Drop an image here.');

    return (
      <EuiMarkdownEditor
        aria-label="Markdown editor"
        dropHandlers={[
          {
            supportedFiles: ['PNG', 'JPEG'],
            accepts: (itemType) => itemType.startsWith('image/'),
            getFormattingForItem: (item) =>
              new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = () =>
                  resolve({
                    text: `![${item.name}](${reader.result})`,
                    config: { block: true },
                  });
                reader.readAsDataURL(item);
              }),
          },
        ]}
        height={250}
        onChange={setValue}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
