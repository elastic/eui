/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, useState, useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { enableFunctionToggleControls } from '../../../.storybook/utils';

import { euiPaletteColorBlind, useColorPickerState } from '../../services';
import { EuiButton } from '../button';
import { EuiFormRow } from '../form';
import { EuiPopover } from '../popover';
import { EuiColorPicker, EuiColorPickerProps } from './color_picker';
import { EuiColorPickerSwatch } from './color_picker_swatch';

const meta: Meta<EuiColorPickerProps> = {
  title: 'Forms/EuiColorPicker/EuiColorPicker',
  component: EuiColorPicker,
  argTypes: {
    color: { control: 'color' },
    append: { control: 'text' },
    prepend: { control: 'text' },
  },
  args: {
    // Component defaults
    showAlpha: false,
    disabled: false,
    readOnly: false,
    fullWidth: false,
    compressed: false,
    isClearable: false,
    isInvalid: false,
    display: 'default',
    mode: 'default',
    secondaryInputDisplay: 'none',
    swatches: euiPaletteColorBlind(),
  },
};
enableFunctionToggleControls(meta, ['onChange']);

export default meta;
type Story = StoryObj<EuiColorPickerProps>;

export const Playground: Story = {
  render: (args) => <StatefulColorPicker {...args} />,
};

export const InFormRow: Story = {
  name: 'In FormRow',
  parameters: {
    vrt: {
      // The visual composition of label + select is tested by form controls separately
      skip: true,
    },
  },
  ...Playground,
  render: (args) => (
    <EuiFormRow label="Pick a color">
      <StatefulColorPicker {...args} />
    </EuiFormRow>
  ),
};

export const InlineWithAllElements: Story = {
  tags: ['vrt-only'],
  args: {
    // Component defaults
    display: 'inline',
    mode: 'default',
    showAlpha: true,
    secondaryInputDisplay: 'top',
  },
};

export const HighContrast: Story = {
  ...InlineWithAllElements,
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
};

export const HighContrastDarkMode: Story = {
  ...HighContrast,
  tags: ['vrt-only'],
  globals: { highContrastMode: true, colorMode: 'dark' },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLInputElement>('.euiHue__range')?.focus?.();
  },
};

export const WithCustomButton: Story = {
  name: 'With custom button',
  parameters: {
    vrt: {
      // Interaction only, the custom button renders nothing EUI owns
      skip: true,
    },
  },
  args: {
    secondaryInputDisplay: 'bottom',
  },
  render: (args) => (
    <StatefulColorPicker
      {...args}
      button={<EuiButton iconType="stopFill">Pick a color</EuiButton>}
    />
  ),
};

const StatefulColorPicker: FunctionComponent<EuiColorPickerProps> = ({
  color: _color,
  format,
  onChange,
  ...args
}) => {
  const [color, setColor] = useState(_color);

  useEffect(() => {
    setColor(_color);
  }, [_color]);

  // Reset the color if hex vs rgba format changes, otherwise the output doesn't update
  useEffect(() => {
    setColor('');
  }, [format]);

  return (
    <EuiColorPicker
      {...args}
      color={color}
      format={format}
      onChange={(text, output) => {
        setColor(text);
        onChange?.(text, output);
      }}
    />
  );
};

export const Basic: Story = {
  args: { display: 'default', showAlpha: false },
  argTypes: {
    display: { control: 'select', options: ['default', 'inline'] },
    showAlpha: { control: 'boolean' },
  },
  render: function Render({ display, showAlpha }: EuiColorPickerProps) {
    const [color, setColor, errors] = useColorPickerState('#D36086');

    return (
      <EuiFormRow label="Pick a color" isInvalid={!!errors} error={errors}>
        <EuiColorPicker
          color={color}
          display={display}
          isInvalid={!!errors}
          onChange={setColor}
          showAlpha={showAlpha}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomButtonSwatch: Story = {
  render: function Render() {
    const [color, setColor, errors] = useColorPickerState('#D36086');

    return (
      <EuiFormRow label="Pick a color" isInvalid={!!errors} error={errors}>
        <EuiColorPicker
          button={
            <EuiColorPickerSwatch
              color={color}
              aria-label="Select a new color"
            />
          }
          color={color}
          isInvalid={!!errors}
          onChange={setColor}
          secondaryInputDisplay="top"
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const EmptyValue: Story = {
  render: function Render() {
    const [color, setColor, errors] = useColorPickerState();
    const isInvalid = color !== '' && !!errors;

    return (
      <EuiFormRow label="Pick a color" isInvalid={isInvalid} error={errors}>
        <EuiColorPicker
          color={color}
          isClearable
          isInvalid={isInvalid}
          onChange={setColor}
          placeholder="Auto"
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Format: Story = {
  render: function Render() {
    const [color, setColor, errors] = useColorPickerState('#D36086');
    const [color2, setColor2, errors2] = useColorPickerState('#D36086');
    const [color3, setColor3, errors3] = useColorPickerState('211, 96, 134');

    return (
      <>
        <EuiFormRow label="Auto format" isInvalid={!!errors} error={errors}>
          <EuiColorPicker
            color={color}
            isInvalid={!!errors}
            onChange={setColor}
          />
        </EuiFormRow>
        <EuiFormRow label="Hex format" isInvalid={!!errors2} error={errors2}>
          <EuiColorPicker
            color={color2}
            format="hex"
            isInvalid={!!errors2}
            onChange={setColor2}
          />
        </EuiFormRow>
        <EuiFormRow label="RGB(a) format" isInvalid={!!errors3} error={errors3}>
          <EuiColorPicker
            color={color3}
            format="rgba"
            isInvalid={!!errors3}
            onChange={setColor3}
            showAlpha
          />
        </EuiFormRow>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Modes: Story = {
  render: function Render() {
    const [color, setColor, errors] = useColorPickerState('#D36086');

    return (
      <>
        <EuiFormRow label="Pick a swatch" isInvalid={!!errors} error={errors}>
          <EuiColorPicker
            color={color}
            isInvalid={!!errors}
            mode="swatch"
            onChange={setColor}
          />
        </EuiFormRow>
        <EuiFormRow label="Pick a color" isInvalid={!!errors} error={errors}>
          <EuiColorPicker
            color={color}
            isInvalid={!!errors}
            mode="picker"
            onChange={setColor}
          />
        </EuiFormRow>
      </>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Inline: Story = {
  render: function Render() {
    const [color, setColor, errors] = useColorPickerState('#D36086');

    return (
      <EuiColorPicker
        aria-label="Pick a color"
        color={color}
        display="inline"
        isInvalid={!!errors}
        onChange={setColor}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithAlpha: Story = {
  render: function Render() {
    const [color, setColor, errors] = useColorPickerState('#D36086');

    return (
      <EuiFormRow
        label="Pick a color with optional opacity"
        isInvalid={!!errors}
        error={errors}
      >
        <EuiColorPicker
          color={color}
          isInvalid={!!errors}
          onChange={setColor}
          showAlpha
          swatches={[
            '#54B399',
            '#6092C0',
            '#D36086',
            '#9170B8',
            '#CA8EAE',
            '#54B39940',
            '#6092C040',
            '#D3608640',
            '#9170B840',
            '#CA8EAE40',
          ]}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomSwatches: Story = {
  render: function Render() {
    const [color, setColor, errors] = useColorPickerState();

    return (
      <EuiFormRow label="Pick a color" isInvalid={!!errors} error={errors}>
        <EuiColorPicker
          color={color}
          isInvalid={!!errors}
          onChange={setColor}
          swatches={['#333', '#666', '#999', '#CCC']}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const InPopover: Story = {
  render: function Render() {
    const [color, setColor] = useColorPickerState('#FFF');
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    return (
      <EuiPopover
        aria-label="Color picker in a popover"
        button={
          <EuiButton
            iconSide="right"
            iconType="chevronSingleDown"
            onClick={() => setIsPopoverOpen((isOpen) => !isOpen)}
          >
            Open popover
          </EuiButton>
        }
        closePopover={() => setIsPopoverOpen(false)}
        isOpen={isPopoverOpen}
      >
        <div style={{ width: 300 }}>
          <EuiFormRow label="Color picker">
            <EuiColorPicker color={color} onChange={setColor} />
          </EuiFormRow>
        </div>
      </EuiPopover>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const FormControlProps: Story = {
  args: { compressed: false, disabled: false, isClearable: true },
  argTypes: {
    compressed: { control: 'boolean' },
    disabled: { control: 'boolean' },
    isClearable: { control: 'boolean' },
  },
  render: function Render({
    compressed,
    disabled,
    isClearable,
  }: EuiColorPickerProps) {
    const [color, setColor, errors] = useColorPickerState('#D36086');

    return (
      <EuiFormRow label="Pick a color" isInvalid={!!errors} error={errors}>
        <EuiColorPicker
          append="Brand"
          color={color}
          compressed={compressed}
          disabled={disabled}
          isClearable={isClearable}
          isInvalid={!!errors}
          onChange={setColor}
          prepend="Primary"
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};
