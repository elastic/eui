/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  disableStorybookControls,
  enableFunctionToggleControls,
} from '../../../../.storybook/utils';
import { EuiCheckbox, EuiCheckboxProps } from './checkbox';

const meta: Meta<EuiCheckboxProps> = {
  title: 'Forms/EuiCheckbox',
  component: EuiCheckbox,
  args: {
    checked: false,
    disabled: false,
    indeterminate: false,
    readOnly: false,
    // set up for easier testing/QA
    id: '',
  },
};
enableFunctionToggleControls(meta, ['onChange']);
disableStorybookControls(meta, ['inputRef']);

export default meta;
type Story = StoryObj<EuiCheckboxProps>;

export const Playground: Story = {
  args: {
    id: 'checkbox',
    label: 'Checkbox label',
  },
  render: (args) => <StatefulCheckbox {...args} />,
};

export const Documentation: Story = {
  parameters: {
    codeSnippet: {
      snippet: `const [checked, setChecked] = useState(false);

<EuiCheckbox
  id="documentation-checkbox"
  label="Send me product updates"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>`,
    },
    vrt: { skip: true },
  },
  render: (_args: EuiCheckboxProps) => (
    <StatefulCheckbox
      id="documentation-checkbox"
      label="Send me product updates"
      onChange={() => {}}
    />
  ),
};

const StatefulCheckbox = ({ checked, onChange, ...rest }: EuiCheckboxProps) => {
  const [_checked, setChecked] = useState(checked);

  useEffect(() => {
    setChecked(checked);
  }, [checked]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(e.target.checked);
    onChange?.(e);
  };

  return <EuiCheckbox checked={_checked} onChange={handleOnChange} {...rest} />;
};
