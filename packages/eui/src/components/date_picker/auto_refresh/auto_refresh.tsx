/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, useState } from 'react';
import classNames from 'classnames';
import { EuiFieldText, EuiFieldTextProps, EuiFormPrepend } from '../../form';
import {
  EuiButtonEmpty,
  CommonEuiButtonEmptyProps,
} from '../../button/button_empty/button_empty';
import { EuiInputPopover, EuiPopover } from '../../popover';
import { EuiToolTip } from '../../tool_tip';
import { useEuiI18n } from '../../i18n';

import { usePrettyInterval } from '../super_date_picker/pretty_interval';
import {
  EuiRefreshInterval,
  EuiRefreshIntervalProps,
} from './refresh_interval';

export type EuiAutoRefreshSharedProps = EuiRefreshIntervalProps & {
  /**
   * Disables the control and its popover. The button keeps focus via `aria-disabled` unless `hasAriaDisabled` is passed, the field uses the native `disabled` attribute.
   */
  isDisabled?: boolean;
};

export type EuiAutoRefreshProps = EuiAutoRefreshSharedProps & {
  /**
   * The input is `readOnly` by default because the input value is handled by the popover form.
   */
  readOnly?: EuiFieldTextProps['readOnly'];
} & Omit<EuiFieldTextProps, 'icon' | 'prepend' | 'controlOnly' | 'readOnly'>;

/**
 * A field and popover to configure an automatic refresh interval.
 *
 * @example
 * ```tsx
 * const [isPaused, setIsPaused] = useState(true);
 * const [refreshInterval, setRefreshInterval] = useState(1000);
 *
 * <EuiAutoRefresh
 *   isPaused={isPaused}
 *   refreshInterval={refreshInterval}
 *   onRefreshChange={(props) => {
 *     setIsPaused(props.isPaused);
 *     setRefreshInterval(props.refreshInterval);
 *   }}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/auto-refresh/|EuiAutoRefresh documentation}
 * @see {@link https://eui.elastic.co/docs/components/auto-refresh.md|EuiAutoRefresh documentation as Markdown, for agents}
 */
export const EuiAutoRefresh: FunctionComponent<EuiAutoRefreshProps> = ({
  className,
  onRefreshChange,
  intervalUnits,
  isDisabled,
  isPaused = true,
  refreshInterval = 1000,
  minInterval = 0,
  readOnly = true,
  ...rest
}) => {
  const classes = classNames('euiAutoRefresh', className);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const autoRefeshLabel = useEuiI18n(
    'euiAutoRefresh.autoRefreshLabel',
    'Auto refresh'
  );

  return (
    <EuiInputPopover
      className={classes}
      fullWidth={rest.fullWidth}
      input={
        <EuiFieldText
          aria-label={autoRefeshLabel}
          onClick={() => setIsPopoverOpen((isOpen) => !isOpen)}
          prepend={
            <EuiFormPrepend
              className="euiFormControlLayout__prepend"
              element="button"
              label={<strong>{autoRefeshLabel}</strong>}
              iconLeft="refreshTime"
              isDisabled={isDisabled}
              onClick={() => setIsPopoverOpen((isOpen) => !isOpen)}
            />
          }
          readOnly={readOnly}
          disabled={isDisabled}
          value={usePrettyInterval(Boolean(isPaused), refreshInterval, {
            unit: intervalUnits,
          })}
          {...rest}
        />
      }
      isOpen={isPopoverOpen}
      closePopover={() => {
        setIsPopoverOpen(false);
      }}
    >
      <EuiRefreshInterval
        onRefreshChange={onRefreshChange}
        isPaused={isPaused}
        refreshInterval={refreshInterval}
        minInterval={minInterval}
        intervalUnits={intervalUnits}
      />
    </EuiInputPopover>
  );
};

export type EuiAutoRefreshButtonProps = EuiAutoRefreshSharedProps & {
  /**
   * Shortens the interval label on the button, for example `1 m` instead of `1 minute`
   */
  shortHand?: boolean;
} & Omit<
    CommonEuiButtonEmptyProps,
    'isSelected' | 'iconType' | 'iconSide' | 'iconSize' | 'onClick' | 'type'
  >;

/**
 * A button showing the current auto refresh interval that opens a popover to toggle and set it.
 *
 * @example
 * ```tsx
 * const [isPaused, setIsPaused] = useState(true);
 * const [refreshInterval, setRefreshInterval] = useState(3000);
 *
 * <EuiAutoRefreshButton
 *   isPaused={isPaused}
 *   refreshInterval={refreshInterval}
 *   onRefreshChange={(props) => {
 *     setIsPaused(props.isPaused);
 *     setRefreshInterval(props.refreshInterval);
 *   }}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/auto-refresh-button/|EuiAutoRefreshButton documentation}
 * @see {@link https://eui.elastic.co/docs/components/auto-refresh-button.md|EuiAutoRefreshButton documentation as Markdown, for agents}
 */
export const EuiAutoRefreshButton: FunctionComponent<
  EuiAutoRefreshButtonProps
> = ({
  className,
  onRefreshChange,
  intervalUnits,
  isDisabled,
  isPaused = true,
  refreshInterval = 1000,
  minInterval = 0,
  shortHand = false,
  size = 's',
  color = 'text',
  ...rest
}) => {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const classes = classNames('euiAutoRefreshButton', className);

  const autoRefeshLabelOff = useEuiI18n(
    'euiAutoRefresh.buttonLabelOff',
    'Auto refresh is off'
  );
  const autoRefeshLabelOn = useEuiI18n(
    'euiAutoRefresh.buttonLabelOn',
    'Auto refresh is on and set to {prettyInterval}',
    {
      prettyInterval: usePrettyInterval(Boolean(isPaused), refreshInterval, {
        unit: intervalUnits,
      }),
    }
  );

  return (
    <EuiPopover
      button={
        <EuiToolTip content={isPaused ? autoRefeshLabelOff : autoRefeshLabelOn}>
          <EuiButtonEmpty
            onClick={() => setIsPopoverOpen((isOpen) => !isOpen)}
            className={classes}
            size={size}
            color={color}
            iconType="refreshTime"
            isDisabled={isDisabled}
            hasAriaDisabled={isDisabled}
            {...rest}
          >
            {usePrettyInterval(Boolean(isPaused), refreshInterval, {
              shortHand,
              unit: intervalUnits,
            })}
          </EuiButtonEmpty>
        </EuiToolTip>
      }
      isOpen={isPopoverOpen}
      closePopover={() => {
        setIsPopoverOpen(false);
      }}
      popoverScreenReaderText={
        isPaused ? autoRefeshLabelOff : autoRefeshLabelOn
      }
    >
      <EuiRefreshInterval
        onRefreshChange={onRefreshChange}
        isPaused={isPaused}
        refreshInterval={refreshInterval}
        minInterval={minInterval}
        intervalUnits={intervalUnits}
      />
    </EuiPopover>
  );
};
