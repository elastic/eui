/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';

import {
  enableFunctionToggleControls,
  hideStorybookControls,
} from '../../../.storybook/utils';
import { VRT_SELECTORS, playDecorator } from '../../../.storybook/vrt';

import { EuiBadge } from '../badge';
import { EuiFlexGroup, EuiFlexItem } from '../flex';
import { EuiHighlight } from '../highlight';
import { EuiIcon } from '../icon';
import { EuiSelectableOption } from './selectable_option';
import {
  EuiSelectable,
  EuiSelectableOnChangeEvent,
  EuiSelectableProps,
} from './selectable';
import { EuiLink } from '../link';

const toolTipProps = {
  toolTipContent: 'This is a tooltip!',
  toolTipProps: { position: 'left' as const },
  value: 4,
};

const options: EuiSelectableOption[] = [
  {
    label: 'Titan',
    'data-test-subj': 'titanOption',
  },
  {
    label: 'Enceladus is disabled',
    disabled: true,
  },
  {
    label: 'Mimas',
    checked: 'on',
  },
  {
    label: 'Dione',
  },
  {
    label: 'Iapetus',
  },
  {
    label: 'Phoebe',
  },
  {
    label: 'Rhea',
  },
  {
    label:
      "Pandora is one of Saturn's moons, named for a Titaness of Greek mythology",
  },
  {
    label: 'Tethys',
  },
  {
    label: 'Hyperion',
  },
];

const meta: Meta<EuiSelectableProps> = {
  title: 'Forms/EuiSelectable',
  component: EuiSelectable,
  parameters: {
    codeSnippet: {
      // TODO: enable once render functions are supported
      skip: true,
    },
  },
  argTypes: {
    singleSelection: { control: 'radio', options: [true, false, 'always'] },
    emptyMessage: { control: 'text' },
    loadingMessage: { control: 'text' },
    noMatchesMessage: { control: 'text' },
    selectableScreenReaderText: { control: 'text' },
  },
  args: {
    searchable: false,
    singleSelection: false,
    isPreFiltered: false,
    allowExclusions: false,
  },
};
hideStorybookControls(meta, ['aria-label']);

export default meta;
type Story = StoryObj<EuiSelectableProps>;

enableFunctionToggleControls(meta, ['onChange', 'onActiveOptionChange']);

export const Playground: Story = {
  args: {
    options,
    // setting up for easier testing/QA
    allowExclusions: false,
    isLoading: false,
    emptyMessage: '',
    loadingMessage: '',
    noMatchesMessage: '',
    selectableScreenReaderText: '',
    searchable: false, // required for typing
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
};

export const Documentation: Story = {
  args: { isInvalid: false, isLoading: false },
  argTypes: {
    isInvalid: { control: 'boolean' },
    isLoading: { control: 'boolean' },
  },
  render: function Render({ isInvalid, isLoading }: EuiSelectableProps) {
    const [options, setOptions] = useState<EuiSelectableOption[]>([
      { label: 'Titan' },
      { label: 'Mimas', checked: 'on' },
      { label: 'Dione' },
    ]);

    return (
      <EuiSelectable
        aria-label="Choose moons"
        isInvalid={isInvalid}
        isLoading={isLoading}
        onChange={setOptions}
        options={options}
        searchable
      >
        {(list, search) => (
          <>
            {search}
            {list}
          </>
        )}
      </EuiSelectable>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithSearch: Story = {
  args: {
    options,
    searchable: true,
    // setting up for easier testing/QA
    searchProps: {
      'data-test-subj': 'selectableSearchHere',
      'aria-label': 'Filter options',
    },
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
};

export const SingleSelection: Story = {
  args: {
    options,
    singleSelection: true,
    searchable: false,
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
};

export const WithTooltip: Story = {
  parameters: {
    controls: {
      include: ['options', 'singleSelection', 'searchable', 'onChange'],
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  args: {
    options: options.map((option, idx) => ({
      ...option,
      ...toolTipProps,
      value: idx,
    })),
    searchable: false,
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
  play: playDecorator(async ({ bodyElement }) => {
    const body = within(bodyElement);
    const options = body.getAllByRole('option');
    const tooltipTarget = (options[0].firstElementChild ??
      options[0]) as HTMLElement;

    await userEvent.hover(tooltipTarget, { pointerEventsCheck: 0 });
    await body.findByRole('tooltip');
  }),
};

export const DisabledWithTooltip: Story = {
  parameters: {
    controls: {
      include: ['options', 'singleSelection', 'searchable', 'onChange'],
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  args: {
    searchable: true,
    options: options.map((option, idx) => ({
      ...option,
      checked: idx === 1 ? 'on' : option.checked,
      hasAriaDisabled: option.disabled,
      ...toolTipProps,
      value: idx,
    })),
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
  play: playDecorator(async ({ bodyElement }) => {
    const body = within(bodyElement);
    const options = body.getAllByRole('option');
    const tooltipTarget = (options[1].firstElementChild ??
      options[1]) as HTMLElement;

    await userEvent.hover(tooltipTarget, { pointerEventsCheck: 0 });
    await body.findByRole('tooltip');
  }),
};

export const WithSearchAndGroups: Story = {
  args: {
    searchable: true,
    // setting up for easier testing/QA
    searchProps: {
      'data-test-subj': 'selectableSearchHere',
      'aria-label': 'Filter options',
    },
    options: [
      { label: 'Group 1', isGroupLabel: true },
      ...[...options].splice(0, 4),
      {
        label: 'Group 2',
        isGroupLabel: true,
        prepend: <EuiIcon type="warning" aria-hidden={true} />,
        append: (
          <EuiFlexItem css={{ alignItems: 'flex-end' }}>
            <EuiLink>append</EuiLink>
          </EuiFlexItem>
        ),
      },
      ...[...options].splice(4, options.length),
    ],
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
};

export const WithoutVirtualization: Story = {
  args: {
    ...Playground.args,
    listProps: {
      isVirtualized: false,
    },
    // same height as virtualized variant to support direct comparison
    height: 208,
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
};

export const WithTruncation: Story = {
  tags: ['vrt-only'],
  args: {
    ...Playground.args,
    options: [
      {
        label:
          'Titan Titan Titan Titan Titan Titan Titan Titan Titan Titan Titan', // CSS truncation
      },
      {
        label:
          'Mimas Mimas Mimas Mimas Mimas Mimas Mimas Mimas Mimas Mimas Mimas',
        truncationProps: { truncation: 'end' }, // EuiTextTruncate truncation
      },
      {
        label:
          'Dione Dione Dione Dione Dione Dione Dione Dione Dione Dione Dione',
        truncationProps: { truncation: 'start' },
      },
      {
        label:
          'Iapetus Iapetus Iapetus Iapetus Iapetus Iapetus Iapetus Iapetus',
        truncationProps: { truncation: 'startEnd' },
      },
      {
        label: 'Phoebe Phoebe Phoebe Phoebe Phoebe Phoebe Phoebe Phoebe Phoebe',
        truncationProps: { truncation: 'middle' },
      },
    ],
    style: { width: 250 },
  },
  render: ({ ...args }: EuiSelectableProps) => <StatefulSelectable {...args} />,
};

export const DocumentationCustomContent: Story = {
  render: function Render(_args: EuiSelectableProps) {
    const [options, setOptions] = useState<EuiSelectableOption[]>([
      { label: 'Netherlands', data: { code: 'NL' } },
      { label: 'Czech Republic', data: { code: 'CZ' } },
      { label: 'South Africa', data: { code: 'ZA' } },
    ]);

    return (
      <EuiSelectable
        aria-label="Choose countries"
        onChange={setOptions}
        options={options}
        renderOption={(option, searchValue) => (
          <EuiFlexGroup alignItems="center" gutterSize="s" responsive={false}>
            <EuiFlexItem>
              <EuiHighlight search={searchValue}>{option.label}</EuiHighlight>
            </EuiFlexItem>
            <EuiFlexItem grow={false}>
              <EuiBadge>{option.data?.code}</EuiBadge>
            </EuiFlexItem>
          </EuiFlexGroup>
        )}
        searchable
      >
        {(list, search) => (
          <>
            {search}
            {list}
          </>
        )}
      </EuiSelectable>
    );
  },
  parameters: { vrt: { skip: true } },
};

const StatefulSelectable = ({
  options,
  onChange,
  onActiveOptionChange,
  ...rest
}: EuiSelectableProps) => {
  const [selectableOptions, setOptions] = useState(options);

  const handleOnChange = (
    options: EuiSelectableOption[],
    event: EuiSelectableOnChangeEvent,
    changedOption: EuiSelectableOption
  ) => {
    setOptions(options);
    onChange?.(options, event, changedOption);
  };

  return (
    <EuiSelectable
      {...rest}
      options={selectableOptions}
      onChange={handleOnChange}
    >
      {(list, search) => (
        <>
          {search}
          {list}
        </>
      )}
    </EuiSelectable>
  );
};
