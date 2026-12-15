/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { userEvent } from 'storybook/test';

import { within } from '../../../../.storybook/test';
import { playDecorator, VRT_SELECTORS } from '../../../../.storybook/vrt';
import {
  enableFunctionToggleControls,
  moveStorybookControlsToCategory,
} from '../../../../.storybook/utils';
import { useIsWithinBreakpoints } from '../../../services';
import { EuiIcon } from '../../icon';
import { _SingleRangeChangeEvent, EuiRangeProps } from './types';
import { EuiRange } from './range';
import { EuiFormAppend, EuiFormPrepend } from '../form_control_layout';
import { EuiFormHelpText } from '../form_help_text';

const meta: Meta<EuiRangeProps> = {
  title: 'Forms/EuiRange',
  component: EuiRange,
  argTypes: {
    append: {
      control: 'radio',
      options: [undefined, 'icon', 'text'],
      mapping: {
        icon: <EuiFormAppend iconLeft="faceHappy" />,
        text: 'Appended',
        undefined: undefined,
      },
    },
    prepend: {
      control: 'radio',
      options: [undefined, 'icon', 'text'],
      mapping: {
        icon: <EuiFormPrepend iconLeft="faceHappy" />,
        text: 'Prepended',
        undefined: undefined,
      },
    },
    valueAppend: {
      control: 'radio',
      options: [undefined, 'icon', 'text'],
      mapping: {
        icon: (
          <>
            {' '}
            <EuiIcon
              type="faceHappy"
              style={{ verticalAlign: 'text-top' }}
              aria-hidden={true}
            />
          </>
        ),
        text: ' Appended',
        undefined: undefined,
      },
    },
    valuePrepend: {
      control: 'radio',
      options: [undefined, 'icon', 'text'],
      mapping: {
        icon: (
          <>
            <EuiIcon
              type="faceHappy"
              style={{ verticalAlign: 'text-top' }}
              aria-hidden={true}
            />{' '}
          </>
        ),
        text: 'Prepended ',
        undefined: undefined,
      },
    },
    showInput: {
      control: 'radio',
      options: [false, true, 'inputWithPopover'],
    },
    inputPopoverProps: {
      if: { arg: 'showInput', eq: 'inputWithPopover' },
    },
  },
  args: {
    min: 0,
    max: 100,
    step: 1,
    compressed: false,
    isLoading: false,
    showLabels: false,
    showInput: false,
    showRange: false,
    showTicks: false,
    showValue: false,
    levels: [],
    // set up for easier testing/QA
    id: '',
    name: '',
    isInvalid: false,
    fullWidth: false,
    inputPopoverProps: {},
    // adding tickInterval value to prevent error about
    // too many ticks when enabling showTicks
    tickInterval: 10,
  },
};

export default meta;
type Story = StoryObj<EuiRangeProps>;

export const Playground: Story = {
  args: {
    value: 50,
  },
  render: (args) => <StatefulPlayground {...args} />,
};
enableFunctionToggleControls(Playground, ['onChange', 'onFocus', 'onBlur']);
moveStorybookControlsToCategory(
  Playground,
  [
    'showInput',
    'append',
    'prepend',
    'inputPopoverProps',
    'isInvalid',
    'isLoading',
  ],
  'Input'
);
moveStorybookControlsToCategory(
  Playground,
  ['showTicks', 'compressed', 'tickInterval', 'ticks'],
  'Ticks'
);
moveStorybookControlsToCategory(
  Playground,
  ['showValue', 'valueAppend', 'valuePrepend'],
  'Value tooltip'
);

export const ValueTooltip: Story = {
  parameters: {
    controls: {
      include: [
        'showValue',
        'valueAppend',
        'valuePrepend',
        'max',
        'min',
        'value',
        'showRange',
      ],
    },
  },
  args: {
    value: 50,
    showValue: true,
  },
  render: (args) => <StatefulPlayground {...args} />,
};

export const Ticks: Story = {
  parameters: {
    controls: {
      include: ['ticks', 'showTicks', 'showRange', 'max', 'min', 'value'],
    },
  },
  args: {
    value: 50,
    showTicks: true,
    ticks: [
      { label: '0 kilobytes', value: 0 },
      { label: '50 kilobytes', value: 50 },
      { label: '100 kilobytes', value: 100 },
    ],
  },
  render: (args) => <StatefulPlayground {...args} />,
};

export const Input: Story = {
  parameters: {
    controls: {
      include: [
        'showInput',
        'append',
        'prepend',
        'inputPopoverProps',
        'isInvalid',
        'isLoading',
        'max',
        'min',
        'value',
      ],
    },
  },
  args: {
    value: 50,
    showInput: true,
  },
  render: (args) => <StatefulPlayground {...args} />,
};

export const Levels: Story = {
  parameters: {
    controls: {
      include: ['levels', 'max', 'min', 'value', 'showLabels'],
    },
  },
  args: {
    value: 50,
    levels: [
      { min: 0, max: 20, color: 'danger' },
      { min: 20, max: 100, color: 'success' },
    ],
    showLabels: true,
    showRange: true,
  },
  render: (args) => <StatefulPlayground {...args} />,
};

const StatefulPlayground = ({ value, onChange, ...rest }: EuiRangeProps) => {
  const [_value, setValue] = useState(value);

  useEffect(() => {
    if (value) {
      setValue(value);
    }
  }, [value]);

  const handleOnChange = (e: _SingleRangeChangeEvent, isValid: boolean) => {
    setValue(e.currentTarget.value);
    onChange?.(e, isValid);
  };

  return <EuiRange value={_value} onChange={handleOnChange} {...rest} />;
};

/**
 * VRT only
 */

export const InputWithPopover: Story = {
  tags: ['vrt-only'],
  parameters: {
    vrt: { selector: VRT_SELECTORS.portal },
  },
  args: {
    showInput: 'inputWithPopover',
    min: 0,
    max: 100,
    value: 50,
    // Should render ticks, levels, highlights, and tooltips in their correct positions
    showLabels: true,
    showValue: true,
    showRange: true,
    showTicks: true,
    tickInterval: 20,
    levels: [
      { min: 0, max: 20, color: 'danger' },
      { min: 20, max: 100, color: 'success' },
    ],
  },
  play: playDecorator(async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('spinbutton'));
    await canvas.waitForEuiPopoverVisible();
  }),
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  args: {
    fullWidth: true,
    compressed: true,
    showInput: true,
    min: 0,
    max: 100,
    value: 50,
    showLabels: true,
    showValue: true,
    showRange: true,
    showTicks: true,
    tickInterval: 20,
  },
};

export const DarkMode: Story = {
  tags: ['vrt-only'],
  globals: { colorMode: 'dark' },
  args: {
    min: 0,
    max: 100,
    value: 50,
    showValue: true,
    showRange: true,
    showTicks: true,
    tickInterval: 50,
  },
};

export const Basic: Story = {
  args: { compressed: false, disabled: false, showLabels: true },
  argTypes: {
    compressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
    showLabels: { control: 'boolean' },
  },
  render: function Render({ compressed, disabled, showLabels }: EuiRangeProps) {
    const [value, setValue] = useState('50');

    return (
      <EuiRange
        aria-label="Choose a value"
        compressed={compressed}
        disabled={disabled}
        max={100}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        showLabels={showLabels}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const PopoverInput: Story = {
  render: function Render(_args: EuiRangeProps) {
    const [value, setValue] = useState('50');

    return (
      <EuiRange
        aria-label="Choose a value"
        max={100}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        showInput="inputWithPopover"
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ValueWithUnit: Story = {
  render: function Render(_args: EuiRangeProps) {
    const [value, setValue] = useState('50');

    return (
      <EuiRange
        aria-label="Choose a value"
        max={100}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        showLabels
        showRange
        showValue
        valueAppend="%"
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const LabeledTicks: Story = {
  render: function Render(_args: EuiRangeProps) {
    const [value, setValue] = useState('28');

    return (
      <EuiRange
        aria-label="Memory"
        max={84}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        showTicks
        ticks={[
          { label: '1 GB', value: 0, accessibleLabel: 'one gigabyte' },
          { label: '2GB', value: 14, accessibleLabel: 'two gigabytes' },
          { label: '4GB', value: 28, accessibleLabel: 'four gigabytes' },
          { label: '8GB', value: 42, accessibleLabel: 'eight gigabytes' },
          { label: '16GB', value: 56, accessibleLabel: 'sixteen gigabytes' },
          { label: '32GB', value: 70, accessibleLabel: 'thirty-two gigabytes' },
          { label: '64GB', value: 84, accessibleLabel: 'sixty-four gigabytes' },
        ]}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const RecommendedLevels: Story = {
  render: function Render(_args: EuiRangeProps) {
    const [value, setValue] = useState('50');

    return (
      <>
        <EuiRange
          aria-describedby="range-levels-help"
          aria-label="Size"
          levels={[
            { min: 0, max: 20, color: 'danger' },
            { min: 20, max: 100, color: 'success' },
          ]}
          max={100}
          min={0}
          onChange={(event) => setValue(event.currentTarget.value)}
          showTicks
          tickInterval={20}
          value={value}
        />
        <EuiFormHelpText id="range-levels-help">
          Recommended levels are 20 and above.
        </EuiFormHelpText>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithInput: Story = {
  render: function Render(_args: EuiRangeProps) {
    const [value, setValue] = useState('50');

    return (
      <EuiRange
        aria-label="Choose a value"
        max={100}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        showInput
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const TickMarks: Story = {
  render: function Render(_args: EuiRangeProps) {
    const [value, setValue] = useState('40');

    return (
      <EuiRange
        aria-label="Choose a value"
        max={100}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        showTicks
        tickInterval={20}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const ResponsiveTickInterval: Story = {
  render: function Render(_args: EuiRangeProps) {
    const [value, setValue] = useState('40');
    const isSmallScreen = useIsWithinBreakpoints(['xs', 's']);

    return (
      <EuiRange
        aria-label="Choose a value"
        max={100}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        showTicks
        tickInterval={isSmallScreen ? 25 : 20}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FullWidth: Story = {
  args: { disabled: false, fullWidth: true },
  argTypes: {
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
  render: function Render({ disabled, fullWidth }: EuiRangeProps) {
    const [value, setValue] = useState('50');

    return (
      <EuiRange
        aria-label="Choose a value"
        disabled={disabled}
        fullWidth={fullWidth}
        max={100}
        min={0}
        onChange={(event) => setValue(event.currentTarget.value)}
        value={value}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
