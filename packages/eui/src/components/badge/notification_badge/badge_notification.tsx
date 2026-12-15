/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, ReactNode, FunctionComponent } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';

import { euiNotificationBadgeStyles } from './badge_notification.styles';

export const COLORS = ['accent', 'primary', 'subdued', 'success'] as const;
export type BadgeNotificationColor = (typeof COLORS)[number];

export const SIZES = ['s', 'm'] as const;
export type BadgeNotificationSize = (typeof SIZES)[number];

export interface EuiNotificationBadgeProps
  extends CommonProps,
    Omit<HTMLAttributes<HTMLSpanElement>, 'color'> {
  /**
   * ReactNode to render as this component's content
   */
  children: ReactNode;
  /**
   * Sets the badge size, `s` or `m`.
   */
  size?: BadgeNotificationSize;
  /**
   * Sets the badge color: `accent`, `primary`, `subdued` or `success`.
   */
  color?: BadgeNotificationColor;
}

/**
 * A small badge for showing a count or short status, such as a number of notifications.
 *
 * @example
 * ```tsx
 * <EuiNotificationBadge>5</EuiNotificationBadge>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/badge-notification/|EuiNotificationBadge documentation}
 * @see {@link https://eui.elastic.co/docs/components/badge-notification.md|EuiNotificationBadge documentation as Markdown, for agents}
 */
export const EuiNotificationBadge: FunctionComponent<
  EuiNotificationBadgeProps
> = ({ children, className, size = 's', color = 'accent', ...rest }) => {
  const classes = classNames('euiNotificationBadge', className);

  const styles = useEuiMemoizedStyles(euiNotificationBadgeStyles);
  const cssStyles = [styles.euiNotificationBadge, styles[size], styles[color]];

  return (
    <span css={cssStyles} className={classes} {...rest}>
      {children}
    </span>
  );
};
