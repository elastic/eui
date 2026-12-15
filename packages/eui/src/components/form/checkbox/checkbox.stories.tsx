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

export const Basic: Story = {
  args: { disabled: false, label: 'Send me product updates', readOnly: false },
  argTypes: {
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    readOnly: { control: 'boolean' },
  },
  render: function Render({ disabled, label, readOnly }: EuiCheckboxProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiCheckbox
        checked={checked}
        disabled={disabled}
        id="basic-checkbox"
        label={label}
        onChange={(event) => setChecked(event.target.checked)}
        readOnly={readOnly}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const IndeterminateParent: Story = {
  render: function Render(_args: EuiCheckboxProps) {
    const [checkedMap, setCheckedMap] = useState({
      logs: true,
      metrics: false,
    });
    const checkedCount = Object.values(checkedMap).filter(Boolean).length;
    const total = Object.keys(checkedMap).length;

    return (
      <>
        <EuiCheckbox
          checked={checkedCount === total}
          id="indeterminate-parent"
          indeterminate={checkedCount > 0 && checkedCount < total}
          label="Data to ship"
          onChange={(event) =>
            setCheckedMap({
              logs: event.target.checked,
              metrics: event.target.checked,
            })
          }
        />
        <EuiCheckbox
          checked={checkedMap.logs}
          id="indeterminate-logs"
          label="Logs"
          onChange={(event) =>
            setCheckedMap({ ...checkedMap, logs: event.target.checked })
          }
        />
        <EuiCheckbox
          checked={checkedMap.metrics}
          id="indeterminate-metrics"
          label="Metrics"
          onChange={(event) =>
            setCheckedMap({ ...checkedMap, metrics: event.target.checked })
          }
        />
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};
