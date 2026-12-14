/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, {
  ReactElement,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { css } from '@emotion/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, waitFor, expect } from 'storybook/test';

import { within } from '../../../.storybook/test';
import {
  enableFunctionToggleControls,
  hideStorybookControls,
} from '../../../.storybook/utils';
import { VRT_SELECTORS, playDecorator } from '../../../.storybook/vrt';
import { EuiCode } from '../code';
import { EuiCopy } from '../copy';
import { EuiFlexItem } from '../flex';
import { EuiFormAppend, EuiFormRow, EuiRange } from '../form';
import { EuiIcon } from '../icon';
import { EuiLink } from '../link';

import { EuiComboBoxOptionMatcher, EuiComboBoxOptionOption } from './types';
import { EuiComboBox, EuiComboBoxProps } from './combo_box';

const options = [
  { label: 'Item 1' },
  { label: 'Item 2' },
  { label: 'Item 3' },
  { label: 'Item 4', disabled: true },
  { label: 'Item 5' },
  { label: 'Item 6' },
  { label: 'Item 7' },
  { label: 'Item 8' },
  { label: 'Item 9' },
  { label: 'Item 10' },
];

const meta: Meta<EuiComboBoxProps<{}>> = {
  title: 'Forms/EuiComboBox',
  // @ts-ignore typescript shenanigans
  component: EuiComboBox,
  argTypes: {
    selectionDisplay: { control: 'radio', options: ['wrap', 'collapse'] },
    singleSelection: {
      control: 'radio',
      options: [false, true, 'asPlainText'],
    },
    append: { control: 'text' },
    prepend: { control: 'text' },
    // Storybook is skipping the Pick<> props from EuiComboBoxList for some annoying reason
    onCreateOption: { control: 'boolean' }, // Set to a true/false for ease of testing
    customOptionText: { control: 'text' },
    renderOption: { control: false }, // Storybook doesn't have a function control type
  },
  args: {
    // Pass options in by default for ease of testing
    options: options,
    selectedOptions: [options[0]],
    // Component defaults
    delimiter: ',',
    sortMatchesBy: 'none',
    singleSelection: false,
    noSuggestions: false,
    async: false,
    isCaseSensitive: false,
    isClearable: true,
    isDisabled: false,
    isInvalid: false,
    isLoading: false,
    autoFocus: false,
    compressed: false,
    fullWidth: false,
    onCreateOption: undefined, // Override Storybook's default callback
    onFocusBadge: false,
    'aria-label': 'Select an item',
  },
};
enableFunctionToggleControls(meta, ['onChange', 'onCreateOption']);

export default meta;
type Story = StoryObj<EuiComboBoxProps<{}>>;

export const Playground: Story = {
  render: (args) => <StatefulComboBox {...args} />,
};

export const Documentation: Story = {
  args: {
    compressed: false,
    fullWidth: false,
    isClearable: true,
    isInvalid: false,
  },
  argTypes: {
    compressed: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    isClearable: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
  },
  render: function Render({
    compressed,
    fullWidth,
    isClearable,
    isInvalid,
  }: EuiComboBoxProps<{}>) {
    const options = [
      { label: 'Apple' },
      { label: 'Banana' },
      { label: 'Cherry' },
    ];
    const [selectedOptions, setSelectedOptions] = useState<
      EuiComboBoxOptionOption[]
    >([]);

    return (
      <EuiComboBox
        aria-label="Choose fruits"
        compressed={compressed}
        fullWidth={fullWidth}
        isClearable={isClearable}
        isInvalid={isInvalid}
        onChange={setSelectedOptions}
        options={options}
        selectedOptions={selectedOptions}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const MultipleInstances: Story = {
  tags: ['vrt-only'],
  parameters: { vrt: { skip: true } },
  render: () => (
    <>
      <StatefulComboBox data-test-subj="combo1" options={options} />
      <StatefulComboBox data-test-subj="combo2" options={options} />
    </>
  ),
};

/**
 * Used by `@elastic/eui-test-helpers` validation tests to verify
 * `EuiComboBoxObject` in `singleSelection={{ asPlainText: true }}` mode.
 * A dedicated story is required because Storybook coerces the URL arg
 * `singleSelection:asPlainText` to boolean `true` (pill mode), making
 * proper asPlainText testing impossible via URL args alone.
 */
export const AsPlainText: Story = {
  tags: ['vrt-only'],
  parameters: { vrt: { skip: true } },
  args: {
    isClearable: true,
    selectedOptions: [],
  },
  render: ({ isClearable, onCreateOption }) => (
    <AsPlainTextStatefulWrapper
      isClearable={isClearable}
      onCreateOption={onCreateOption}
    />
  ),
};

/**
 * Used by `@elastic/eui-test-helpers` validation tests to verify that
 * `clear()` and `setSelectedOptions()` work when the selection contains
 * options created via `onCreateOption` (not present in the `options` array).
 */
export const WithOnCreateOption: Story = {
  tags: ['vrt-only'],
  parameters: { vrt: { skip: true } },
  args: {
    selectedOptions: [],
  },
  render: (args) => <StatefulComboBox {...args} onCreateOption={() => {}} />,
};

export const DocumentationCustomValues: Story = {
  render: function Render() {
    const [selectedOptions, setSelectedOptions] = useState<
      EuiComboBoxOptionOption[]
    >([]);
    const options = [
      { label: 'Kibana' },
      { label: 'Elasticsearch' },
      { label: 'Logstash' },
    ];

    const onCreateOption = (searchValue: string) => {
      setSelectedOptions([...selectedOptions, { label: searchValue }]);
    };

    return (
      <EuiFormRow
        label="Tags"
        helpText="Type a value and press Enter to add it."
      >
        <EuiComboBox
          placeholder="Choose or add tags"
          options={options}
          selectedOptions={selectedOptions}
          onChange={setSelectedOptions}
          onCreateOption={onCreateOption}
        />
      </EuiFormRow>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DocumentationAsync: Story = {
  render: function Render() {
    const allOptions = [
      { label: 'Titan' },
      { label: 'Enceladus' },
      { label: 'Mimas' },
      { label: 'Dione' },
      { label: 'Iapetus' },
      { label: 'Phoebe' },
      { label: 'Rhea' },
      { label: 'Tethys' },
      { label: 'Hyperion' },
    ];
    const [options, setOptions] = useState<EuiComboBoxOptionOption[]>([]);
    const [selectedOptions, setSelectedOptions] = useState<
      EuiComboBoxOptionOption[]
    >([]);
    const [isLoading, setIsLoading] = useState(false);
    const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

    const onSearchChange = (searchValue: string) => {
      clearTimeout(timeoutRef.current);
      setIsLoading(true);
      timeoutRef.current = setTimeout(() => {
        // Simulates a server request
        setIsLoading(false);
        setOptions(
          allOptions.filter((option) =>
            option.label.toLowerCase().includes(searchValue.toLowerCase())
          )
        );
      }, 800);
    };

    return (
      <EuiComboBox
        aria-label="Search moons"
        placeholder="Search moons"
        async
        options={options}
        selectedOptions={selectedOptions}
        isLoading={isLoading}
        onChange={setSelectedOptions}
        onSearchChange={onSearchChange}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DocumentationGroups: Story = {
  render: function Render() {
    const [selectedOptions, setSelectedOptions] = useState<
      EuiComboBoxOptionOption[]
    >([]);
    const options = [
      {
        label: 'Colors',
        options: [
          { label: 'Red' },
          { label: 'Blue' },
          { label: 'Yellow' },
          { label: 'Green' },
        ],
      },
      {
        label: 'Sounds',
        options: [
          { label: 'Pop' },
          { label: 'Hiss' },
          { label: 'Screech' },
          { label: 'Ding' },
        ],
      },
    ];

    return (
      <EuiComboBox
        aria-label="Combo box with groups"
        placeholder="These options are grouped"
        options={options}
        selectedOptions={selectedOptions}
        onChange={setSelectedOptions}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DocumentationSingleSelection: Story = {
  render: function Render() {
    const [selectedOptions, setSelectedOptions] = useState<
      EuiComboBoxOptionOption[]
    >([{ label: 'Titan' }]);
    const options = [
      { label: 'Titan' },
      { label: 'Enceladus' },
      { label: 'Mimas' },
      { label: 'Dione' },
    ];

    return (
      <EuiComboBox
        aria-label="Choose a moon"
        onChange={setSelectedOptions}
        options={options}
        selectedOptions={selectedOptions}
        singleSelection={{ asPlainText: true }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const DocumentationOptions: Story = {
  render: function Render() {
    const options = [
      {
        label: 'Titan',
        prepend: <EuiIcon size="s" type="bell" aria-hidden={true} />,
        toolTipContent: 'The largest moon of Saturn',
      },
      {
        label: 'Enceladus',
        append: <EuiIcon size="s" type="bolt" aria-hidden={true} />,
        color: '#6092C0',
      },
      { label: 'Mimas', color: 'accent' },
      { label: 'Dione is disabled', disabled: true },
    ];
    const [selectedOptions, setSelectedOptions] = useState<
      EuiComboBoxOptionOption[]
    >([options[0], options[1]]);

    return (
      <EuiComboBox
        aria-label="Moons with extra content"
        onChange={setSelectedOptions}
        options={options}
        selectedOptions={selectedOptions}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithCustomOptionIds: Story = {
  parameters: {
    controls: {
      include: ['options', 'selectedOptions', 'onChange'],
    },
    // This story is visually effectively the same as Playground
    vrt: { skip: true },
  },
  args: {
    options: [
      { id: 'item-1', label: 'Item 1' },
      { id: 'item-2', label: 'Item 2' },
      { id: 'item-3', label: 'Item 3' },
      { id: 'item-4', label: 'Item 4', disabled: true },
      { id: 'item-5', label: 'Item 5' },
      { id: 'item-6', label: 'Item 6' },
      { id: 'item-7', label: 'Item 7' },
      { id: 'item-8', label: 'Item 8' },
      { id: 'item-9', label: 'Item 9' },
      { id: 'item-10', label: 'Item 10' },
    ],
  },
  render: (args) => <StatefulComboBox {...args} />,
};

export const RowHeightAuto: Story = {
  parameters: {
    controls: {
      include: ['rowHeight', 'singleSelection', 'options', 'onChange'],
    },
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    autoFocus: true,
    singleSelection: false,
    rowHeight: 'auto',
    selectedOptions: [
      { label: 'elastic.task_manager_metrics.metrics.message' },
    ],
    options: [
      { label: 'elastic.task_manager_metrics.metrics.error' },
      { label: 'elastic.task_manager_metrics.metrics.last_update' },
      { label: 'elastic.task_manager_metrics.metrics.message' },
      {
        label:
          'elastic.task_manager_metrics.metrics.task_overdue.value.by_type.insolence',
      },
      {
        label:
          'elastic.task_manager_metrics.metrics.task_overdue.value.by_type.nudge',
      },
      {
        label:
          'elastic.task_manager_metrics.metrics.task_overdue.value.by_type.advancement',
      },
      {
        label:
          'elastic.task_manager_metrics.metrics.task_overdue.value.by_type.outlaw',
      },
      {
        label:
          'elastic.task_manager_metrics.metrics.task_overdue.value.by_type.representation',
      },
      {
        label:
          'elastic.task_manager_metrics.metrics.task_overdue.value.by_type.tomb',
      },
      {
        label:
          'elastic.task_manager_metrics.metrics.task_overdue.value.by_type.march',
      },
      { label: 'elastic.task_manager_metrics.metrics.task_claim.timestamp' },
      {
        label: 'elastic.task_manager_metrics.metrics.task_claim.value.duration',
      },
      {
        label: 'elastic.task_manager_metrics.metrics.task_claim.value.success',
      },
      { label: 'elastic.task_manager_metrics.metrics.task_claim.value.total' },
    ],
  },
  render: (args) => <StatefulComboBox {...args} />,
};

export const WithTooltip: Story = {
  parameters: {
    controls: {
      include: ['fullWidth', 'options', 'selectedOptions', 'onChange'],
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  args: {
    options: options.map((option, idx) => ({
      ...option,
      toolTipContent: 'This is a tooltip!',
      toolTipProps: {
        position: 'left' as const,
        ['data-test-subj']: `tooltip-${idx}`,
      },
      value: idx,
    })),
  },
  render: (args) => <StatefulComboBox {...args} />,
  play: playDecorator(async (context) => {
    const { bodyElement, step } = context;

    const canvas = within(bodyElement);

    await step(
      'show popover on click, then hover first option to show its tooltip',
      async () => {
        await userEvent.click(canvas.getByRole('combobox'));
        await waitFor(() => {
          expect(canvas.getByRole('listbox')).toBeVisible();
        });

        const options = canvas.getAllByRole('option');

        // The tooltip anchor is a child of the option li. Hovering the li itself
        // won't trigger its onMouseOver — we must hover an element inside it.
        await userEvent.hover(options[0].firstElementChild ?? options[0]);
        await waitFor(() => expect(canvas.getByRole('tooltip')).toBeVisible());
      }
    );
  }),
};
// manually hide onChange as it's not important as control but needs to be included
// to use the defined control (via enableFunctionToggleControls) in the stateful wrapper
hideStorybookControls(WithTooltip, ['onChange']);

export const CustomMatcher: Story = {
  parameters: {
    codeSnippet: {
      resolveStoryElementOnly: true,
    },
  },
  render: (args) => <StoryCustomMatcher {...args} />,
};

export const Groups: Story = {
  parameters: {
    controls: {
      include: ['options'],
    },
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    options: [
      { label: 'Group 1', isGroupLabelOption: true },
      ...[...options].splice(0, 3),
      {
        label: 'Group 2',
        isGroupLabelOption: true,
        prepend: '#prepend ',
        append: (
          <EuiFlexItem css={{ alignItems: 'flex-end' }}>
            <EuiLink>(append)</EuiLink>
          </EuiFlexItem>
        ),
      },
      ...[...options].splice(3, options.length),
    ],
    autoFocus: true,
  },
  render: (args) => <StatefulComboBox {...args} />,
};

export const NestedOptionsGroups: Story = {
  parameters: {
    controls: {
      include: ['options'],
    },
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    options: [
      {
        label: 'Group 1',
        isGroupLabelOption: true,
        options: [...options].splice(0, 3),
      },
      {
        label: 'Group 2',
        isGroupLabelOption: true,
        prepend: '#prepend ',
        append: (
          <EuiFlexItem css={{ alignItems: 'flex-end' }}>
            <EuiLink>(append)</EuiLink>
          </EuiFlexItem>
        ),
        options: [...options].splice(3, options.length),
      },
    ],
    autoFocus: true,
  },
  render: (args) => <StatefulComboBox {...args} />,
};

export const CustomTruncation: Story = {
  name: 'truncationProps',
  parameters: {
    controls: {
      include: ['options', 'truncationProps'],
    },
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    options: [
      options[0],
      { label: 'Item 2 with a long label that should truncation by default' },
      {
        label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        truncationProps: { truncation: 'start', truncationOffset: 5 },
      },
      ...options.slice(3, options.length),
    ],
    style: { width: 200 },
    truncationProps: {
      truncation: 'middle',
    },
    autoFocus: true,
  },
  render: (args) => <StatefulComboBox {...args} />,
};

/**
 * VRT only
 */

export const DefaultTruncation: Story = {
  tags: ['vrt-only'],
  parameters: {
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    options: [
      options[0],
      { label: 'Item 2 with a long label that should truncation by default' },
      ...options.slice(2, options.length),
    ],
    autoFocus: true,
  },
  render: (args) => <StatefulComboBox {...args} />,
};

export const IconsAndManyOptionsSelected: Story = {
  tags: ['vrt-only'],
  args: {
    singleSelection: false,
    selectedOptions: options,
  },
  render: (args) => <StatefulComboBox {...args} />,
};

type AppendRenderer = (
  selectedOptions: Array<EuiComboBoxOptionOption<{}>>
) => EuiComboBoxProps<{}>['append'];

const ResizableComboBox = ({
  appendRenderer,
  ...args
}: EuiComboBoxProps<{}> & { appendRenderer?: AppendRenderer }) => {
  const [width, setWidth] = useState(480);

  return (
    <>
      <EuiFormRow label="Width (px)" display="rowCompressed">
        <EuiRange
          min={280}
          max={1000}
          step={10}
          value={width}
          onChange={(e) => setWidth(Number(e.currentTarget.value))}
          showValue
          compressed
          aria-label="Combo box width"
        />
      </EuiFormRow>
      <div style={{ inlineSize: width, maxInlineSize: '100%' }}>
        <StatefulComboBox {...args} appendRenderer={appendRenderer} fullWidth />
      </div>
    </>
  );
};

const appendCopyButton: AppendRenderer = (selectedOptions) => (
  <EuiCopy
    textToCopy={selectedOptions.map(({ label }) => label).join(', ')}
    beforeMessage="Copy selected options"
    // The button has the same accessible name, so don't announce it twice. A
    // successful copy is still announced by the live region of `EuiCopy`.
    tooltipProps={{ disableScreenReaderOutput: true }}
  >
    {(copy) => (
      <EuiFormAppend
        element="button"
        iconLeft="copy"
        aria-label="Copy selected options"
        onClick={copy}
      />
    )}
  </EuiCopy>
);

const manyOptions = [
  'docs-checkout-*',
  'docs-checkout-payments-system-*',
  'audit-payments-*',
  'events-2026.11.*',
  'logs-nginx-*',
  'metrics-system-*',
  'traces-apm-*',
  'profiling-*',
].map((label) => ({ label }));

export const MultiSelectWithPrependAndAppend: Story = {
  parameters: {
    controls: {
      include: [
        'prepend',
        'compressed',
        'selectionDisplay',
        'options',
        'selectedOptions',
        // Function toggles need their control (and its action mapping), otherwise
        // the raw `true` arg is used as the callback
        'onChange',
        'onCreateOption',
        'isDisabled',
      ],
    },
    vrt: { selector: '#story-wrapper .euiComboBox' },
    codeSnippet: {
      // A function, to only list the props that matter: the generator would print
      // all args (including the long option lists and the default props)
      snippet: ({ args }: { args: EuiComboBoxProps<{}> }) => `
        <EuiComboBox
          aria-label="Select items"
          options={options}
          selectedOptions={selectedOptions}
          onChange={setSelectedOptions}
          selectionDisplay="${args.selectionDisplay}"
          ${typeof args.prepend === 'string' ? `prepend="${args.prepend}"` : ''}
          ${args.compressed ? 'compressed' : ''}
          ${args.isDisabled ? 'isDisabled' : ''}
          append={
            <EuiCopy
              textToCopy={selectedOptions.map(({ label }) => label).join(', ')}
              beforeMessage="Copy selected options"
              tooltipProps={{ disableScreenReaderOutput: true }}
            >
              {(copy) => (
                <EuiFormAppend
                  element="button"
                  iconLeft="copy"
                  aria-label="Copy selected options"
                  onClick={copy}
                />
              )}
            </EuiCopy>
          }
        />
      `,
    },
  },
  args: {
    singleSelection: false,
    prepend: 'Documents',
    selectionDisplay: 'wrap',
    options: manyOptions,
    selectedOptions: manyOptions,
  },
  render: (args) => (
    <ResizableComboBox {...args} appendRenderer={appendCopyButton} />
  ),
};

export const MultiSelectCollapse: Story = {
  ...MultiSelectWithPrependAndAppend,
  args: {
    ...MultiSelectWithPrependAndAppend.args,
    selectionDisplay: 'collapse',
  },
  // Behavior (keyboard, resizing) is covered by unit and Cypress tests. This only
  // makes sure the overflow has been calculated before the screenshot is taken.
  play: playDecorator(async ({ bodyElement }) => {
    const canvas = within(bodyElement);
    await waitFor(() =>
      expect(canvas.getByTestSubject('comboBoxCollapsedBadge')).toBeVisible()
    );
  }),
};

const ContainerSizingRow = ({
  label,
  inline,
  children,
}: {
  label: string;
  inline?: boolean;
  children: ReactElement;
}) => (
  <div
    css={({ euiTheme }) => css`
      margin-block-end: ${euiTheme.size.base};
    `}
  >
    <EuiFormRow
      label={label}
      css={css`
        ${inline ? 'display: inline-block;' : 'max-inline-size: 400px;'}
      `}
    >
      {children}
    </EuiFormRow>
  </div>
);

export const MultiSelectCollapseContainerSizing: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      include: ['selectionDisplay', 'compressed', 'selectedOptions'],
    },
  },
  args: {
    singleSelection: false,
    selectionDisplay: 'collapse',
    options: options,
    selectedOptions: options,
  },
  // Makes sure the overflow has been calculated before the screenshot is taken.
  play: playDecorator(async ({ bodyElement }) => {
    const canvas = within(bodyElement);
    await waitFor(() =>
      expect(
        canvas.getAllByTestSubject('comboBoxCollapsedBadge')[0]
      ).toBeVisible()
    );
  }),
  render: (args) => (
    <>
      <ContainerSizingRow label="Block container (400px)">
        <StatefulComboBox {...args} />
      </ContainerSizingRow>
      <ContainerSizingRow label="Inline-block container (full)" inline>
        <StatefulComboBox {...args} />
      </ContainerSizingRow>
      <ContainerSizingRow label="Inline-block container (1)" inline>
        <StatefulComboBox
          {...args}
          selectedOptions={
            args.selectedOptions?.[0] ? [args.selectedOptions[0]] : []
          }
        />
      </ContainerSizingRow>
      <ContainerSizingRow label="Inline-block container (0)" inline>
        <StatefulComboBox {...args} selectedOptions={[]} />
      </ContainerSizingRow>
    </>
  ),
};

/**
 * Helpers
 */

const StatefulComboBox = ({
  singleSelection,
  onCreateOption,
  onChange,
  append,
  appendRenderer,
  ...args
}: EuiComboBoxProps<{}> & { appendRenderer?: AppendRenderer }) => {
  const [selectedOptions, setSelectedOptions] = useState(args.selectedOptions);
  useEffect(() => {
    setSelectedOptions(args.selectedOptions);
  }, [args.selectedOptions]);

  const handleOnChange: EuiComboBoxProps<{}>['onChange'] = (
    options,
    ...args
  ) => {
    setSelectedOptions(options);
    onChange?.(options, ...args);
  };
  const _onCreateOption: EuiComboBoxProps<{}>['onCreateOption'] = (
    searchValue,
    ...args
  ) => {
    const createdOption = { label: searchValue };
    setSelectedOptions((prevState) =>
      !prevState || singleSelection
        ? [createdOption]
        : [...prevState, createdOption]
    );
    onCreateOption?.(searchValue, ...args);
  };
  return (
    <EuiComboBox
      singleSelection={
        // @ts-ignore Specific to Storybook control
        singleSelection === 'asPlainText'
          ? { asPlainText: true }
          : Boolean(singleSelection)
      }
      {...args}
      append={appendRenderer ? appendRenderer(selectedOptions ?? []) : append}
      selectedOptions={selectedOptions}
      onChange={handleOnChange}
      onCreateOption={onCreateOption ? _onCreateOption : undefined}
    />
  );
};

const AsPlainTextStatefulWrapper = ({
  isClearable,
  onCreateOption,
}: Pick<EuiComboBoxProps<{}>, 'isClearable' | 'onCreateOption'>) => {
  const [selectedOptions, setSelectedOptions] = useState(
    [] as NonNullable<EuiComboBoxProps<{}>['selectedOptions']>
  );
  const _onCreateOption: EuiComboBoxProps<{}>['onCreateOption'] = (
    searchValue
  ) => {
    setSelectedOptions([{ label: searchValue }]);
  };
  return (
    <EuiComboBox
      singleSelection={{ asPlainText: true }}
      options={options}
      selectedOptions={selectedOptions}
      onChange={(opts) => setSelectedOptions(opts)}
      onCreateOption={onCreateOption ? _onCreateOption : undefined}
      isClearable={isClearable}
      aria-label="Select an item"
      data-test-subj="testComboBox"
    />
  );
};

const StoryCustomMatcher = ({
  singleSelection,
  onChange,
  ...args
}: EuiComboBoxProps<{}>) => {
  const [selectedOptions, setSelectedOptions] = useState(args.selectedOptions);
  const handleOnChange: EuiComboBoxProps<{}>['onChange'] = (
    options,
    ...args
  ) => {
    setSelectedOptions(options);
    onChange?.(options, ...args);
  };

  const optionMatcher = useCallback<EuiComboBoxOptionMatcher<unknown>>(
    ({ option, searchValue }) => {
      return option.label.startsWith(searchValue);
    },
    []
  );

  return (
    <>
      <p>
        This matcher example uses <EuiCode>option.label.startsWith()</EuiCode>.
        Only options that start exactly like the given search string will be
        matched.
      </p>
      <br />
      <EuiComboBox
        singleSelection={
          // @ts-ignore Specific to Storybook control
          singleSelection === 'asPlainText'
            ? { asPlainText: true }
            : Boolean(singleSelection)
        }
        {...args}
        selectedOptions={selectedOptions}
        onChange={handleOnChange}
        optionMatcher={optionMatcher}
      />
    </>
  );
};
