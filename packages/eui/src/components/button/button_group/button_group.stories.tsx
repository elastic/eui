/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { disableStorybookControls } from '../../../../.storybook/utils';

import { VRT_SELECTORS } from '../../../../.storybook/vrt';
import { EuiSpacer } from '../../spacer';
import {
  EuiButtonGroup,
  EuiButtonGroupProps,
  EuiButtonGroupOptionProps,
  EuiButtonGroupChildrenProps,
} from './button_group';
import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiToolTip } from '../../tool_tip';
import { EuiButton } from '../button';
import { EuiButtonIcon } from '../button_icon';

const meta: Meta<EuiButtonGroupProps> = {
  title: 'Navigation/EuiButtonGroup',
  // @ts-ignore This still works for Storybook controls, even though Typescript complains
  component: EuiButtonGroup,
  argTypes: {
    type: {
      options: ['single', 'multi'],
      control: { type: 'radio' },
    },
    idSelected: {
      control: 'text',
      if: { arg: 'type', eq: 'single' },
    },
    idToSelectedMap: {
      control: 'object',
      if: { arg: 'type', eq: 'multi' },
    },
  },
  args: {
    // Component defaults
    type: 'single',
    buttonSize: 's',
    color: 'text',
    isDisabled: false,
    hasAriaDisabled: false,
    isFullWidth: false,
    isIconOnly: false,
    options: [],
  },
};
disableStorybookControls(meta, ['type']);

export default meta;
type Story = StoryObj<EuiButtonGroupProps>;

const options: EuiButtonGroupOptionProps[] = [
  {
    id: 'button1',
    label: 'Option one',
  },
  {
    id: 'button2',
    label: 'Option two',
  },
  {
    id: 'button3',
    label: 'Option three',
  },
];

const StatefulEuiButtonGroupSingle = (props: any) => {
  const [idSelected, setIdSelected] = useState(props.idSelected);

  return (
    <EuiButtonGroup
      {...props}
      onChange={(id) => setIdSelected(id)}
      idSelected={idSelected}
    />
  );
};

export const SingleSelection: Story = {
  args: {
    legend: 'EuiButtonGroup - single selection',
    options,
    type: 'single',
    idSelected: 'button1',
  },
  render: ({ ...args }) => <StatefulEuiButtonGroupSingle {...args} />,
};

const StatefulEuiButtonGroupMulti = (props: any) => {
  const [idToSelectedMap, setIdToSelectedMap] = useState<
    Record<string, boolean>
  >(props.idToSelectedMap);

  const onChange = (id: string) => {
    const newSelectedMap = {
      ...idToSelectedMap,
      [id]: !idToSelectedMap[id],
    };
    setIdToSelectedMap(newSelectedMap);
  };

  return (
    <EuiButtonGroup
      type="multi"
      {...props}
      onChange={onChange}
      idToSelectedMap={idToSelectedMap}
    />
  );
};

export const MultiSelection: Story = {
  args: {
    legend: 'EuiButtonGroup - multiple selections',
    options,
    type: 'multi',
    idToSelectedMap: { button1: true },
  },
  render: ({ ...args }) => <StatefulEuiButtonGroupMulti {...args} />,
};

export const WithTooltips: Story = {
  parameters: {
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    legend: 'EuiButtonGroup - tooltip UI testing',
    isIconOnly: true, // Start example with icons to demonstrate usefulness of tooltips
    options: [
      {
        id: 'button1',
        iconType: 'radar',
        label: 'No tooltip',
      },
      {
        id: 'button2',
        iconType: 'check',
        label: 'Standard tooltip',
        toolTipContent: 'Hello world',
        autoFocus: true, // dev-only usage to showcase tooltip on load
      } as EuiButtonGroupOptionProps,
      {
        id: 'customToolTipProps',
        iconType: 'warning',
        label: 'Custom tooltip',
        toolTipContent: 'Custom tooltip position',
        toolTipProps: {
          position: 'right',
          title: 'Hello world',
        },
        // Consumers could also opt to hide titles if preferred
        title: '',
      },
    ],
    type: 'multi',
    idToSelectedMap: { button1: true },
  },
  render: ({ ...args }) => <StatefulEuiButtonGroupMulti {...args} />,
};

export const DisabledWithTooltips: Story = {
  ...WithTooltips,
  parameters: {
    ...WithTooltips.parameters,
    controls: {
      include: ['options', 'isDisabled', 'hasAriaDisabled'],
    },
  },
  args: {
    ...WithTooltips.args,
    isDisabled: true,
    hasAriaDisabled: true,
  },
};

/** VRT only */

export const IconOnly: Story = {
  tags: ['vrt-only'],
  args: {
    legend: 'EuiButtonGroup - isIconOnly',
    options: [
      {
        id: 'button1',
        label: 'Option one',
        iconType: 'faceHappy',
      },
      {
        id: 'button2',
        label: 'Option two',
        iconType: 'faceNeutral',
      },
      {
        id: 'button3',
        label: 'Option three',
        iconType: 'faceSad',
      },
    ],
    type: 'single',
    idSelected: 'button1',
    isIconOnly: true,
  },
  render: function Render({ ...args }: EuiButtonGroupProps) {
    return (
      <>
        <EuiButtonGroup {...args} buttonSize="compressed" />
        <EuiSpacer />
        <EuiButtonGroup {...args} buttonSize="s" />
        <EuiSpacer />
        <EuiButtonGroup {...args} buttonSize="m" />
      </>
    );
  },
};

export const HighContrast: Story = {
  tags: ['vrt-only'],
  globals: { highContrastMode: true },
  render: () => {
    const props = {
      options: [
        { id: '1', label: 'One', isDisabled: true },
        { id: '2', label: 'Two' },
        { id: '3', label: 'Three' },
        { id: '4', label: 'Four' },
        { id: '5', label: 'Five' },
        { id: '6', label: 'Six' },
      ],
      type: 'multi' as const,
      idToSelectedMap: { '3': true, '4': true },
      legend: '',
      onChange: () => {},
    };
    return (
      <>
        <EuiButtonGroup {...props} color="primary" />
        <br />
        <br />
        <EuiButtonGroup {...props} buttonSize="compressed" />
      </>
    );
  },
};

export const SelectionVariant: StoryObj<EuiButtonGroupChildrenProps> = {
  render: function Render(_args: EuiButtonGroupChildrenProps) {
    const [idSelected, setIdSelected] = useState('grid');

    return (
      <EuiButtonGroup
        legend="View"
        variant="selection"
        idSelected={idSelected}
        onChange={(id) => setIdSelected(id)}
      >
        <EuiButton id="grid">Grid</EuiButton>
        <EuiButton id="list">List</EuiButton>
        <EuiButton id="table">Table</EuiButton>
      </EuiButtonGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const SegmentedWithDividers: StoryObj<EuiButtonGroupChildrenProps> = {
  render: (_args: EuiButtonGroupChildrenProps) => (
    <EuiFlexGroup alignItems="flexStart" gutterSize="l" responsive={false}>
      <EuiFlexItem grow={false}>
        <EuiButtonGroup legend="Row actions" showDividers variant="segmented">
          <EuiButton>Delete</EuiButton>
          <EuiButton>Rename</EuiButton>
          <EuiButton>Duplicate</EuiButton>
        </EuiButtonGroup>
      </EuiFlexItem>
      <EuiFlexItem grow={false}>
        <EuiButtonGroup
          layout="vertical"
          legend="Zoom"
          showDividers
          variant="segmented"
        >
          <EuiToolTip content="Zoom in" disableScreenReaderOutput>
            <EuiButtonIcon aria-label="Zoom in" iconType="plusCircle" />
          </EuiToolTip>
          <EuiToolTip content="Zoom out" disableScreenReaderOutput>
            <EuiButtonIcon aria-label="Zoom out" iconType="minusCircle" />
          </EuiToolTip>
        </EuiButtonGroup>
      </EuiFlexItem>
    </EuiFlexGroup>
  ),
  parameters: { vrt: { skip: true } },
};

export const Compressed: Story = {
  render: function Render(_args: EuiButtonGroupProps) {
    const [idSelected, setIdSelected] = useState('list');

    return (
      <EuiButtonGroup
        buttonSize="compressed"
        idSelected={idSelected}
        isFullWidth
        legend="View"
        onChange={(id) => setIdSelected(id)}
        options={[
          { id: 'list', label: 'List' },
          { id: 'grid', label: 'Grid' },
          { id: 'table', label: 'Table' },
        ]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const Options: Story = {
  render: function Render(_args: EuiButtonGroupProps) {
    const [idSelected, setIdSelected] = useState('list');

    return (
      <EuiButtonGroup
        idSelected={idSelected}
        legend="View"
        onChange={(id) => setIdSelected(id)}
        options={[
          { id: 'list', label: 'List' },
          { id: 'grid', label: 'Grid' },
          { id: 'table', label: 'Table' },
        ]}
        type="single"
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const OptionsIconOnly: Story = {
  render: function Render(_args: EuiButtonGroupProps) {
    const [idSelected, setIdSelected] = useState('list');

    return (
      <EuiButtonGroup
        idSelected={idSelected}
        isIconOnly
        legend="View"
        onChange={(id) => setIdSelected(id)}
        options={[
          { id: 'list', iconType: 'listBullet', label: 'List' },
          { id: 'grid', iconType: 'grid', label: 'Grid' },
          { id: 'table', iconType: 'table', label: 'Table' },
        ]}
        type="single"
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const OptionsWithTooltips: Story = {
  render: function Render(_args: EuiButtonGroupProps) {
    const [idSelected, setIdSelected] = useState('list');

    return (
      <EuiButtonGroup
        idSelected={idSelected}
        isIconOnly
        legend="View"
        onChange={(id) => setIdSelected(id)}
        options={[
          {
            id: 'list',
            iconType: 'listBullet',
            label: 'List',
            toolTipContent: 'Show as a list',
          },
          {
            id: 'grid',
            iconType: 'grid',
            label: 'Grid',
            toolTipContent: 'Show as a grid',
            toolTipProps: { position: 'bottom' },
          },
        ]}
        type="single"
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
