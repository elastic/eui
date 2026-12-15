/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { useEffect, useState } from 'react';
import moment from 'moment';
import 'moment/locale/de';
import { css } from '@emotion/react';
import type { Meta, ReactRenderer, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent, waitFor } from 'storybook/test';
import type { StoryContext } from 'storybook/internal/csf';

import { within } from '../../../../.storybook/test';
import { VRT_SELECTORS } from '../../../../.storybook/vrt';
import { enableFunctionToggleControls } from '../../../../.storybook/utils';

import { EuiLink } from '../../link';
import {
  ApplyTime,
  REFRESH_UNIT_OPTIONS,
  OnRefreshChangeProps,
} from '../types';

import {
  EuiSuperDatePicker,
  EuiSuperDatePickerProps,
  OnRefreshProps,
  OnTimeChangeProps,
} from './super_date_picker';
import { EuiFieldText } from '../../form';
import { EuiFlexGroup, EuiFlexItem } from '../../flex';
import { EuiButtonIcon, EuiButtonEmpty } from '../../button';
import { EuiOutsideClickDetector } from '../../outside_click_detector';
import { EuiSearchBar } from '../../search_bar';
import { EuiText } from '../../text';

const meta: Meta<EuiSuperDatePickerProps> = {
  title: 'Forms/EuiSuperDatePicker/EuiSuperDatePicker',
  component: EuiSuperDatePicker,
  decorators: [
    (Story, { args }) => (
      <div
        css={({ euiTheme }) =>
          css`
            /* create space for popover to open without overlapping the inputs */
            padding: ${euiTheme.size.s};
          `
        }
      >
        <Story {...args} />
      </div>
    ),
  ],
  argTypes: {
    refreshIntervalUnits: {
      control: 'radio',
      options: [undefined, ...REFRESH_UNIT_OPTIONS],
    },
  },
  args: {
    dateFormat: 'MMM D, YYYY @ HH:mm:ss.SSS',
    end: 'now',
    isAutoRefreshOnly: false,
    isDisabled: false,
    isPaused: true,
    recentlyUsedRanges: [],
    refreshInterval: 1000,
    showUpdateButton: true,
    canRoundRelativeUnits: true,
    start: 'now-15m',
    timeFormat: 'HH:mm',
    width: 'restricted',
    // set up for easier testing/QA
    compressed: false,
    isLoading: false,
    isQuickSelectOnly: false,
    commonlyUsedRanges: [{ start: 'now/d', end: 'now/d', label: 'Today' }],
    maxDate: undefined,
    minDate: undefined,
    timeZoneDisplayProps: { timeZone: 'Browser' },
  },
};
enableFunctionToggleControls(meta, ['onTimeChange']);

export default meta;
type Story = StoryObj<EuiSuperDatePickerProps>;

export const Playground: Story = {
  render: (args) => <StatefulSuperDatePicker {...args} />,
};
enableFunctionToggleControls(Playground, [
  'onFocus',
  'onRefresh',
  'onRefreshChange',
]);

export const CustomQuickSelectPanel: Story = {
  parameters: {
    controls: {
      include: ['customQuickSelectPanels', 'onTimeChange'],
    },
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    customQuickSelectPanels: [
      {
        title: 'Custom quick select panel',
        content: <CustomPanel />,
      },
    ],
  },
  render: (args) => <StatefulSuperDatePicker {...args} />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    await step('show popover on click of the quick select button', async () => {
      await canvas.waitForAndClick('superDatePickerToggleQuickMenuButton');
      await canvas.waitForEuiPopoverVisible();
      expect(canvas.getByText('Custom quick select panel')).toBeVisible();
    });
  },
};

export const RestrictedRange: Story = {
  parameters: {
    controls: {
      include: [
        'dateFormat',
        'start',
        'end',
        'minDate',
        'maxDate',
        'onTimeChange',
      ],
    },
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    minDate: moment('10/01/2024'),
    maxDate: moment('11/01/2028'),
  },
  render: (args) => <StatefulSuperDatePicker {...args} />,
};

export const QuickSelectOnly: Story = {
  parameters: {
    controls: {
      include: ['isQuickSelectOnly'],
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  args: {
    // Use a fixed absolute (strict ISO) start so the button renders a stable
    // formatted date instead of a drifting relative "~ N years ago" label
    start: '2025-01-01T00:00:00.000Z',
    end: 'now',
    isQuickSelectOnly: false,
  },
  render: function Render(args) {
    const [isCollapsed, setCollapsed] = useState(
      args.isQuickSelectOnly ?? false
    );

    useEffect(() => {
      if (args.isQuickSelectOnly == null) return;

      setCollapsed(args.isQuickSelectOnly);
    }, [args.isQuickSelectOnly]);

    return (
      <EuiFlexGroup>
        <EuiFieldText
          onFocus={() => setCollapsed(true)}
          onBlur={() => setCollapsed(false)}
        />
        <EuiSuperDatePicker
          {...args}
          isQuickSelectOnly={isCollapsed}
          quickSelectButtonProps={{
            onClick: () => setCollapsed(false),
          }}
        />
      </EuiFlexGroup>
    );
  },
  play: async ({ canvasElement }: StoryContext<ReactRenderer>) => {
    const canvas = within(canvasElement);

    await waitFor(async () => {
      expect(
        canvas.getByTestSubject('superDatePickerToggleQuickMenuButton')
      ).toBeInTheDocument();
    });

    await fireEvent.click(
      canvas.getByTestSubject('superDatePickerToggleQuickMenuButton')
    );
  },
};

export const TimeWindowButtons: Story = {
  args: {
    showTimeWindowButtons: {
      // make it easy to toggle in the UI
      showZoomIn: false,
    },
    showUpdateButton: false,
  },
  render: (args) => <StatefulSuperDatePicker {...args} />,
};

export const TimeWindowButtonsWithZoomIn: Story = {
  tags: ['vrt-only'],
  args: {
    showTimeWindowButtons: {
      showZoomIn: true,
    },
    showUpdateButton: false,
  },
  render: (args) => <StatefulSuperDatePicker {...args} />,
};

export const CustomTimeZoneDisplay: Story = {
  parameters: {
    controls: {
      include: ['timeZoneDisplayProps'],
    },
    vrt: {
      selector: VRT_SELECTORS.portal,
    },
  },
  args: {
    // Use a strict ISO start so the button renders a stable formatted date
    // instead of a drifting relative "~ N years ago" label
    start: '2025-01-01T00:00:00.000Z',
    timeZoneDisplayProps: {
      timeZone: 'America/Los_Angeles',
      // Pin the offset reference date so the label doesn't change with DST
      date: moment('2025-07-01T00:00:00.000Z'),
      customRender: ({ nameDisplay }) => (
        <>
          {nameDisplay}
          <EuiButtonIcon
            aria-label="Time zones database"
            href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones"
            target="_blank"
            rel="noopener noreferrer"
            iconType="documentation"
          />
        </>
      ),
    },
  },
  render: (args) => <StatefulSuperDatePicker {...args} />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('show popover on click of the date picker button', async () => {
      await fireEvent.click(
        canvas.getByTestSubject('superDatePickerstartDatePopoverButton')
      );

      await canvas.waitForEuiPopoverVisible();

      expect(await canvas.findByText(/Los_Angeles/)).toBeVisible();
    });
  },
};

/**
 * VRT only
 */
export const CollapsedQuickSelectOnly: Story = {
  tags: ['vrt-only'],
  parameters: {
    controls: {
      include: ['isQuickSelectOnly'],
    },
    vrt: { selector: VRT_SELECTORS.portal },
  },
  args: {
    // Use a strict ISO start so the button renders a stable formatted date
    // instead of a drifting relative "~ N years ago" label
    start: '2025-01-01T00:00:00.000Z',
    end: 'now',
    isQuickSelectOnly: false,
  },
  render: function Render(args) {
    const [isCollapsed, setCollapsed] = useState(
      args.isQuickSelectOnly ?? false
    );

    useEffect(() => {
      if (args.isQuickSelectOnly == null) return;

      setCollapsed(args.isQuickSelectOnly);
    }, [args.isQuickSelectOnly]);

    return (
      <EuiFlexGroup>
        <EuiFieldText
          onFocus={() => setCollapsed(true)}
          data-test-subj="superDatePickerInput"
        />
        <EuiSuperDatePicker
          {...args}
          isQuickSelectOnly={isCollapsed}
          quickSelectButtonProps={{
            onClick: () => setCollapsed(false),
          }}
        />
      </EuiFlexGroup>
    );
  },
  play: async ({ canvasElement }: StoryContext<ReactRenderer>) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestSubject('superDatePickerInput');

    await waitFor(async () => {
      expect(input).toBeInTheDocument();
    });

    input.focus();
  },
};

export const OverflowingChildren: Story = {
  tags: ['vrt-only'],
  // Use a strict ISO start so the button renders a stable formatted date
  // instead of a drifting relative "~ N years ago" label
  args: { start: '1999-12-31T00:00:00.000Z' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 400 }}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const startButton = canvas.getByTestSubject(
      'superDatePickerstartDatePopoverButton'
    );
    const getAbsoluteTab = () =>
      canvas.getByTestSubject('superDatePickerAbsoluteTab');

    await fireEvent.click(startButton);
    await canvas.waitForEuiPopoverVisible();
    await fireEvent.click(getAbsoluteTab());
    await fireEvent.click(startButton);
    await canvas.waitForEuiPopoverHidden();
  },
};

export const TimeWindowButtonsCompressed: Story = {
  tags: ['vrt-only'],
  args: {
    showTimeWindowButtons: true,
    showUpdateButton: false,
    compressed: true,
  },
  render: (args) => <StatefulSuperDatePicker {...args} />,
};

/**
 * Helpers
 */

const StatefulSuperDatePicker = (props: EuiSuperDatePickerProps) => {
  const { onTimeChange, isLoading, start, end, ...rest } = props;

  const [_isLoading, setIsLoading] = useState(isLoading);
  const [_start, setStart] = useState(start);
  const [_end, setEnd] = useState(end);

  useEffect(() => {
    setIsLoading(isLoading);
  }, [isLoading]);

  useEffect(() => {
    setStart(start);
  }, [start]);

  useEffect(() => {
    setEnd(end);
  }, [end]);

  const handleOnTimeChange = ({ start, end, ...rest }: OnTimeChangeProps) => {
    setStart(start);
    setEnd(end);
    setIsLoading(true);
    startLoading();
    onTimeChange?.({ start, end, ...rest });
  };

  const onRefresh = ({ start, end, refreshInterval }: OnRefreshProps) => {
    return new Promise((resolve) => {
      setTimeout(resolve, 100);
    }).then(() => {
      onRefresh?.({ start, end, refreshInterval });
    });
  };

  const startLoading = () => {
    setTimeout(stopLoading, 1000);
  };

  const stopLoading = () => {
    setIsLoading(false);
  };

  return (
    <EuiSuperDatePicker
      isLoading={_isLoading}
      start={_start}
      end={_end}
      onTimeChange={handleOnTimeChange}
      onRefresh={onRefresh}
      {...rest}
    />
  );
};

function CustomPanel({ applyTime }: { applyTime?: ApplyTime }) {
  function applyMyCustomTime() {
    applyTime!({ start: 'now-30d', end: 'now+7d' });
  }

  return (
    <EuiLink onClick={applyMyCustomTime}>Entire dataset timerange</EuiLink>
  );
}

export const Basic: Story = {
  args: { compressed: false, isQuickSelectOnly: false, width: 'restricted' },
  argTypes: {
    compressed: { control: 'boolean' },
    isQuickSelectOnly: { control: 'boolean' },
    width: { control: 'select', options: ['restricted', 'full', 'auto'] },
  },
  render: ({
    compressed,
    isQuickSelectOnly,
    width,
  }: EuiSuperDatePickerProps) => (
    <EuiSuperDatePicker
      compressed={compressed}
      end="now"
      isQuickSelectOnly={isQuickSelectOnly}
      onRefreshChange={() => {}}
      onTimeChange={() => {}}
      start="now-15m"
      width={width}
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const AutoRefresh: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [start, setStart] = useState('now-15m');
    const [end, setEnd] = useState('now');
    const [isPaused, setIsPaused] = useState(false);
    const [refreshInterval, setRefreshInterval] = useState(5000);
    const [refreshCount, setRefreshCount] = useState(0);

    const onTimeChange = ({ start, end }: OnTimeChangeProps) => {
      setStart(start);
      setEnd(end);
    };

    const onRefreshChange = ({
      isPaused,
      refreshInterval,
    }: OnRefreshChangeProps) => {
      setIsPaused(isPaused);
      setRefreshInterval(refreshInterval);
    };

    return (
      <EuiFlexGroup direction="column" alignItems="flexStart">
        <EuiSuperDatePicker
          start={start}
          end={end}
          isPaused={isPaused}
          refreshInterval={refreshInterval}
          onTimeChange={onTimeChange}
          onRefreshChange={onRefreshChange}
          onRefresh={() => setRefreshCount(refreshCount + 1)}
        />
        <EuiText size="s">Refreshed {refreshCount} times</EuiText>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const UpdateButton: Story = {
  args: { showUpdateButton: 'iconOnly' },
  argTypes: {
    showUpdateButton: { control: 'select', options: [true, false, 'iconOnly'] },
  },
  render: ({ showUpdateButton }: EuiSuperDatePickerProps) => (
    <EuiSuperDatePicker
      end="now"
      onTimeChange={() => {}}
      showUpdateButton={showUpdateButton}
      start="now-15m"
    />
  ),
  parameters: { vrt: { skip: true } },
};

export const SearchBarPattern: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [isQuickSelectOnly, setIsQuickSelectOnly] = useState(false);

    return (
      <EuiFlexGroup gutterSize="s">
        <EuiFlexItem style={{ minWidth: '50%' }}>
          <EuiOutsideClickDetector
            isDisabled={!isQuickSelectOnly}
            onOutsideClick={() => setIsQuickSelectOnly(false)}
          >
            <EuiSearchBar
              box={{
                'aria-label': 'Filter using KQL',
                append: <EuiButtonEmpty>KQL</EuiButtonEmpty>,
                onBlur: () => setIsQuickSelectOnly(false),
                onClick: () => setIsQuickSelectOnly(true),
                onFocus: () => setIsQuickSelectOnly(true),
                placeholder: 'type:visualization -dashboard',
              }}
            />
          </EuiOutsideClickDetector>
        </EuiFlexItem>
        <EuiFlexItem grow={false}>
          <EuiSuperDatePicker
            end="now"
            isQuickSelectOnly={isQuickSelectOnly}
            onTimeChange={() => {}}
            start="now-30m"
          />
        </EuiFlexItem>
      </EuiFlexGroup>
    );
  },
  parameters: { vrt: { skip: true } },
};

export const QuickSelectPanels: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [start, setStart] = useState('now-15m');
    const [end, setEnd] = useState('now');

    return (
      <EuiSuperDatePicker
        end={end}
        onTimeChange={({ start, end }: OnTimeChangeProps) => {
          setStart(start);
          setEnd(end);
        }}
        start={start}
        commonlyUsedRanges={[
          { start: 'now/d', end: 'now/d', label: 'Today' },
          { start: 'now/w', end: 'now/w', label: 'This week' },
        ]}
        recentlyUsedRanges={[
          { start: 'now-7d', end: 'now' },
          { start: 'now-30d', end: 'now' },
        ]}
        customQuickSelectPanels={[
          {
            title: 'Custom quick select panel',
            content: (
              <EuiText size="s">
                <p>Your own content.</p>
              </EuiText>
            ),
          },
        ]}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const CustomQuickSelectRender: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [start, setStart] = useState('now-15m');
    const [end, setEnd] = useState('now');

    return (
      <EuiSuperDatePicker
        end={end}
        onTimeChange={({ start, end }: OnTimeChangeProps) => {
          setStart(start);
          setEnd(end);
        }}
        start={start}
        customQuickSelectRender={({ commonlyUsedRanges, quickSelect }) => (
          <>
            {commonlyUsedRanges}
            {quickSelect}
          </>
        )}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithTimeWindowButtons: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [start, setStart] = useState('now-15m');
    const [end, setEnd] = useState('now');

    return (
      <EuiSuperDatePicker
        end={end}
        onTimeChange={({ start, end }: OnTimeChangeProps) => {
          setStart(start);
          setEnd(end);
        }}
        start={start}
        showTimeWindowButtons={{ showZoomIn: true, zoomFactor: 0.25 }}
        showUpdateButton={false}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithLocale: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [start, setStart] = useState('2025-03-01T00:00:00.000Z');
    const [end, setEnd] = useState('now');

    return (
      <EuiSuperDatePicker
        end={end}
        onTimeChange={({ start, end }: OnTimeChangeProps) => {
          setStart(start);
          setEnd(end);
        }}
        start={start}
        dateFormat="D. MMM YYYY"
        locale="de"
        timeFormat="HH:mm"
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const WithTimeZoneDisplay: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [start, setStart] = useState('now-15m');
    const [end, setEnd] = useState('now');

    return (
      <EuiSuperDatePicker
        end={end}
        onTimeChange={({ start, end }: OnTimeChangeProps) => {
          setStart(start);
          setEnd(end);
        }}
        start={start}
        timeZoneDisplayProps={{ timeZone: 'America/Los_Angeles' }}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};

export const MinAndMaxDate: Story = {
  render: function Render(_args: EuiSuperDatePickerProps) {
    const [start, setStart] = useState('now-15m');
    const [end, setEnd] = useState('now');

    return (
      <EuiSuperDatePicker
        end={end}
        onTimeChange={({ start, end }: OnTimeChangeProps) => {
          setStart(start);
          setEnd(end);
        }}
        start={start}
        maxDate={moment('2028-11-01')}
        minDate={moment('2024-10-01')}
      />
    );
  },
  parameters: { vrt: { skip: true } },
};
