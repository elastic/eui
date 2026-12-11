/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../../.storybook/utils';
import { EuiRadio, EuiRadioProps } from './radio';

const meta: Meta<EuiRadioProps> = {
  title: 'Forms/EuiRadio',
  component: EuiRadio,
  argTypes: {
    label: { control: 'text' },
  },
  args: {
    checked: false,
    disabled: false,
    // set up for easier testing/QA
    id: '',
    name: '',
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiRadioProps>;

export const Playground: Story = {
  args: {
    id: 'radio',
    label: 'Radio label',
    value: 'radio-1',
  },
};

export const Documentation: Story = {
  parameters: {
    codeSnippet: {
      snippet: `const [selected, setSelected] = useState('small');

<>
  <EuiRadio
    id="documentation-radio-small"
    name="size"
    label="Small"
    checked={selected === 'small'}
    onChange={() => setSelected('small')}
  />
  <EuiRadio
    id="documentation-radio-large"
    name="size"
    label="Large"
    checked={selected === 'large'}
    onChange={() => setSelected('large')}
  />
</>`,
    },
    vrt: { skip: true },
  },
  render: (_args: EuiRadioProps) => <DocumentationRadios />,
};

const DocumentationRadios = () => {
  const [selected, setSelected] = useState('small');

  return (
    <>
      <EuiRadio
        id="documentation-radio-small"
        name="size"
        label="Small"
        checked={selected === 'small'}
        onChange={() => setSelected('small')}
      />
      <EuiRadio
        id="documentation-radio-large"
        name="size"
        label="Large"
        checked={selected === 'large'}
        onChange={() => setSelected('large')}
      />
    </>
  );
};
