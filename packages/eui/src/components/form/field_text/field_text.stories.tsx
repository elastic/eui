/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  disableStorybookControls,
  moveStorybookControlsToCategory,
} from '../../../../.storybook/utils';

import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiButton } from '../../button';
import { EuiFormRow } from '../form_row';
import { EuiFieldText, EuiFieldTextProps } from './field_text';

const meta: Meta<EuiFieldTextProps> = {
  title: 'Forms/EuiFieldText',
  component: EuiFieldText,
  argTypes: {
    // For quicker/easier QA
    icon: { control: 'text' },
    prepend: { control: 'text' },
    append: { control: 'text' },
    value: { control: 'text' },
    compressed: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
  args: {
    // Component defaults
    compressed: false,
    fullWidth: false,
    isInvalid: false,
    isLoading: false,
    disabled: false,
    readOnly: false,
    controlOnly: false,
    // Added for easier testing
    placeholder: 'EuiFieldText',
    id: '',
    name: '',
  },
};

export default meta;
type Story = StoryObj<EuiFieldTextProps>;
disableStorybookControls(meta, ['inputRef']);

export const Playground: Story = {};

export const IconShape: Story = {
  parameters: {
    controls: {
      include: [
        'icon',
        'compressed',
        'fullWidth',
        'prepend',
        'append',
        'isInvalid',
        'isLoading',
        'disabled',
        'readOnly',
      ],
    },
  },
  argTypes: { icon: { control: 'object' } },
  args: { icon: { type: 'warning', color: 'warning', side: 'left' } },
};
// Move other props below the icon prop
moveStorybookControlsToCategory(IconShape, [
  'compressed',
  'fullWidth',
  'isInvalid',
  'isLoading',
  'disabled',
  'readOnly',
  'prepend',
  'append',
]);

export const AutoFill: Story = {
  parameters: {
    controls: { include: ['name', 'isInvalid'] },
    // Browser-native autofill styling, not reproducible in VRT
    vrt: { skip: true },
  },
  decorators: [
    (Story) => (
      <form action="#">
        In Chrome: Type any text, press Enter, then go back and select the
        autofill suggestion. Test light+dark mode as well as invalid state
        <br />
        <br />
        <Story />
      </form>
    ),
  ],
  args: {
    name: 'autofill-test',
  },
};

export const WithFormRow: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      label="Version"
      helpText="Use the major.minor format. You can use wildcards * to span over multiple versions."
    >
      <EuiFieldText name="version" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const Invalid: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      label="Version"
      isInvalid
      error="Use the major.minor format, for example 8.15."
    >
      <EuiFieldText isInvalid name="version" defaultValue="8" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithPrependAndAppend: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFieldText
      aria-label="Website"
      append=".com"
      icon="globe"
      prepend="https://"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  args: { 'aria-label': 'Full width field', fullWidth: true },
  parameters: { vrt: { skip: true } },
};

export const ReadOnlyAndDisabled: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFlexGroup gutterSize="s" responsive={false}>
      <EuiFlexItem>
        <EuiFieldText
          aria-label="Read only"
          defaultValue="Read only"
          readOnly
        />
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiFieldText aria-label="Disabled" defaultValue="Disabled" disabled />
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const WithPlaceholder: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow label="Phone number">
      <EuiFieldText placeholder="+33600000000" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const LabelWithHelpText: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      helpText="Use the `major.minor` format. You can use wildcards `*` to span over multiple versions."
      label="Version"
    >
      <EuiFieldText placeholder="2.*" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const LongLabel: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow label="Numeric version (e.g. `2.*`)">
      <EuiFieldText />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const HelpTextClarifyingInput: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      helpText="Use shorthand notation, such as 30s, 10m, or 1h."
      label="Timeout"
    >
      <EuiFieldText />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const HelpTextCompleteSentence: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      helpText="This is the name that will be visible to other users."
      label="Name"
    >
      <EuiFieldText />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const PlaceholderWithSimpleExample: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      helpText="Include the international call prefix."
      label="Phone number"
    >
      <EuiFieldText placeholder="+33600000000" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const PlaceholderStartingWithExample: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow helpText="Include the port number." label="Endpoint">
      <EuiFieldText placeholder="e.g. https://example.com:9500" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const PlaceholderWithEssentialHelpText: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow helpText="Enter a valid IP address." label="Source">
      <EuiFieldText placeholder="192.168.132.6" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const PlaceholderWithNoValue: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFormRow
      helpText="Enter CIDR or IP address. For example, `192.168.132.6/22`."
      label="Source"
    >
      <EuiFieldText placeholder="Type here" />
    </EuiFormRow>
  ),
  parameters: { vrt: { skip: true } },
};

export const LabelsAsPlaceholders: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFlexGroup responsive={false} style={{ maxWidth: 600 }}>
      <EuiFlexItem>
        <EuiFormRow>
          <EuiFieldText aria-label="Key" placeholder="Key" />
        </EuiFormRow>
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiFormRow>
          <EuiFieldText aria-label="Value" placeholder="Value" />
        </EuiFormRow>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiFormRow>
          <EuiButton>Add</EuiButton>
        </EuiFormRow>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const LabelsOutsideFields: Story = {
  render: (_args: EuiFieldTextProps) => (
    <EuiFlexGroup responsive={false} style={{ maxWidth: 600 }}>
      <EuiFlexItem>
        <EuiFormRow label="Key">
          <EuiFieldText />
        </EuiFormRow>
      </EuiFlexItem>
      <EuiFlexItem>
        <EuiFormRow label="Value">
          <EuiFieldText />
        </EuiFormRow>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiFormRow hasEmptyLabelSpace>
          <EuiButton>Add</EuiButton>
        </EuiFormRow>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};
