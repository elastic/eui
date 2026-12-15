/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { enableFunctionToggleControls } from '../../../../.storybook/utils';
import { EuiSwitch, EuiSwitchEvent, EuiSwitchProps } from './switch';
import { useGeneratedHtmlId } from '../../../services';
import { EuiFormRow } from '../form_row';
import { EuiBasicTable } from '../../basic_table';

const meta: Meta<EuiSwitchProps> = {
  title: 'Forms/EuiSwitch',
  component: EuiSwitch,
  argTypes: {
    label: { control: 'text' },
    // @ts-expect-error - disabling hidden internal-only prop
    mini: { table: { disable: true } },
  },
  args: {
    showLabel: true,
    type: 'button',
    // set up for easier testing/QA
    compressed: false,
    disabled: false,
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiSwitchProps>;

export const Playground: Story = {
  args: {
    checked: false,
    label: 'Switch label',
  },
  render: (args) => <StatefulSwitch {...args} />,
};

const StatefulSwitch = ({ checked, onChange, ...rest }: EuiSwitchProps) => {
  const [_checked, setChecked] = useState(checked);

  useEffect(() => {
    setChecked(checked);
  }, [checked]);

  const handleOnChange = (e: EuiSwitchEvent) => {
    setChecked(e.target.checked);
    onChange?.(e);
  };

  return <EuiSwitch checked={_checked} onChange={handleOnChange} {...rest} />;
};

// adding a specific story for VRT permutation testing, excluded
// from the sidebar via the added tag (filtering is set up in the manager.ts file)
export const KitchenSink: Story = {
  tags: ['vrt-only'],
  render: () => {
    const sizes = ['uncompressed', 'compressed', 'mini'] as const;
    const disabledStates = [false, true];
    const checkedStates = [true, false];
    return (
      <div style={{ display: 'flex', gap: 20 }}>
        {sizes.map((size) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {disabledStates.map((disabled) =>
              checkedStates.map((checked) => (
                <EuiSwitch
                  disabled={disabled}
                  checked={checked}
                  onChange={() => {}}
                  label="Label"
                  compressed={size === 'compressed'}
                  mini={size === 'mini'}
                />
              ))
            )}
          </div>
        ))}
      </div>
    );
  },
};

export const KitchenSinkHighContrast: Story = {
  ...KitchenSink,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

export const Basic: Story = {
  args: { compressed: false, label: 'Malware protection' },
  argTypes: {
    compressed: { control: 'boolean' },
    label: { control: 'text' },
  },
  render: function Render({ compressed, label }: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiSwitch
        checked={checked}
        compressed={compressed}
        label={label}
        onChange={(event) => setChecked(event.target.checked)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const HiddenLabel: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiFormRow display="columnCompressed" label="Autoscaling">
        <EuiSwitch
          checked={checked}
          compressed
          label="Autoscaling"
          onChange={(event) => setChecked(event.target.checked)}
          showLabel={false}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const StateLabel: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);
    const stateId = useGeneratedHtmlId({ prefix: 'switchState' });

    return (
      <EuiFormRow
        display="columnCompressed"
        label={<span id={stateId}>Show something</span>}
      >
        <EuiSwitch
          aria-describedby={stateId}
          checked={checked}
          compressed
          label={checked ? 'on' : 'off'}
          onChange={(event) => setChecked(event.target.checked)}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Compressed: Story = {
  args: { compressed: true },
  argTypes: { compressed: { control: 'boolean' } },
  render: function Render({ compressed }: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiSwitch
        checked={checked}
        compressed={compressed}
        label="Malware protection"
        onChange={(event) => setChecked(event.target.checked)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const StaticNounLabel: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiSwitch
        checked={checked}
        label="Malware protection"
        onChange={(event) => setChecked(event.target.checked)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const IfEnabledLabel: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiSwitch
        checked={checked}
        label="If enabled, uses malware protection"
        onChange={(event) => setChecked(event.target.checked)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const VerbLabelWithHelpText: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiFormRow helpText="Rollover when an index is 30 days old or reaches 50 gigabytes.">
        <EuiSwitch
          checked={checked}
          label="Use recommended defaults"
          onChange={(event) => setChecked(event.target.checked)}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const VerbOnlyLabel: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [checked, setChecked] = useState(false);

    return (
      <EuiSwitch
        checked={checked}
        label="Enable"
        onChange={(event) => setChecked(event.target.checked)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PastTenseInTable: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [items, setItems] = useState([
      { id: '1', name: 'Malware protection', enabled: true },
      { id: '2', name: 'Ransomware protection', enabled: false },
    ]);

    return (
      <EuiBasicTable
        columns={[
          {
            field: 'enabled',
            name: 'Enabled',
            render: (enabled: boolean, item: { id: string }) => (
              <EuiSwitch
                checked={enabled}
                compressed
                label="Enabled"
                onChange={(event) =>
                  setItems(
                    items.map((i) =>
                      i.id === item.id
                        ? { ...i, enabled: event.target.checked }
                        : i
                    )
                  )
                }
                showLabel={false}
              />
            ),
          },
          { field: 'name', name: 'Name' },
        ]}
        items={items}
        responsiveBreakpoint={false}
        tableCaption="Protections"
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const StateInLabel: Story = {
  render: function Render(_args: EuiSwitchProps) {
    const [checked, setChecked] = useState(true);

    return (
      <EuiSwitch
        checked={checked}
        label="Log enabled"
        onChange={(event) => setChecked(event.target.checked)}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
