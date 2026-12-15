/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */
/* eslint-disable @elastic/eui/prefer-eui-icon-tip */

import React, { FunctionComponent } from 'react';

import { PropsOf } from '../common';
import { useEuiI18n } from '../i18n';
import { EuiIcon, IconSize, IconType } from '../icon';
import { EuiToolTip, EuiToolTipProps } from './tool_tip';

export type EuiIconTipProps = Omit<EuiToolTipProps, 'children' | 'position'> & {
  /**
   * Children are not allowed as they are built using the icon props
   */
  children?: never;
  /**
   * Color of the icon: one of EUI's named colors or any CSS color. Passed to `EuiIcon`.
   */
  color?: string;
  /**
   * Icon shown as the tooltip trigger. Accepts any `EuiIcon` type.
   */
  type?: IconType;
  /**
   * Size of the icon, passed to `EuiIcon`.
   */
  size?: IconSize;
  /**
   * Explain what this icon means for screen readers. Falls back to a localized "Info".
   */
  'aria-label'?: string;
  /**
   * Pass certain props down to `EuiIcon`. They are applied last and can override the icon props above, except `type`.
   */
  // EuiIconTip's `type` is passed to EuiIcon, so we want to exclude `type` from
  // iconProps; however, due to TS's bivariant function arguments `type` could be
  // passed without any error/feedback so we explicitly set it to `never` type
  iconProps?: Omit<PropsOf<typeof EuiIcon>, 'type'> & { type?: never };
  /**
   * Suggested position of the tooltip relative to the icon. It changes if there is not enough room.
   */
  // Copied from EuiToolTipProps, but made optional. Default applied below.
  position?: EuiToolTipProps['position'];
};

/**
 * An icon that shows a tooltip on hover or focus. Use it to add supplementary information next to a label.
 *
 * @example
 * ```tsx
 * <EuiIconTip aria-label="Source maps help" content="Source maps map minified code to the original source" position="right" size="m" />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/icon-tip/|EuiIconTip documentation}
 * @see {@link https://eui.elastic.co/docs/components/icon-tip.md|EuiIconTip documentation as Markdown, for agents}
 */
export const EuiIconTip: FunctionComponent<EuiIconTipProps> = ({
  type = 'question',
  'aria-label': ariaLabel,
  color,
  size,
  iconProps,
  position = 'top',
  ...rest
}) => {
  const defaultAriaLabel = useEuiI18n('euiIconTip.defaultAriaLabel', 'Info');

  return (
    <EuiToolTip position={position} {...rest}>
      <EuiIcon
        tabIndex={0}
        type={type}
        color={color}
        size={size}
        aria-label={ariaLabel || defaultAriaLabel}
        {...iconProps}
      />
    </EuiToolTip>
  );
};
