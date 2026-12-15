/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { forwardRef, HTMLAttributes, Ref, ReactNode } from 'react';
import classNames from 'classnames';

import { useEuiMemoizedStyles } from '../../../services';
import { CommonProps } from '../../common';

import { euiBadgeGroupStyles } from './badge_group.styles';

export const GUTTER_SIZES = ['none', 'xs', 's'] as const;
type BadgeGroupGutterSize = (typeof GUTTER_SIZES)[number];

export interface EuiBadgeGroupProps {
  /**
   * Gap between badges, both horizontally and when they wrap onto new lines.
   */
  gutterSize?: BadgeGroupGutterSize;
  /**
   * Should be a list of `EuiBadge`s, but can also be any other element
   */
  children?: ReactNode;
}

/**
 * Wraps a set of badges and spaces them evenly.
 *
 * @example
 * ```tsx
 * <EuiBadgeGroup>
 *   <EuiBadge>Badge</EuiBadge>
 *   <EuiBadge>Badge</EuiBadge>
 *   <EuiBadge>Badge</EuiBadge>
 * </EuiBadgeGroup>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/badge-group/|EuiBadgeGroup documentation}
 * @see {@link https://eui.elastic.co/docs/components/badge-group.md|EuiBadgeGroup documentation as Markdown, for agents}
 */
export const EuiBadgeGroup = forwardRef<
  HTMLDivElement,
  CommonProps & HTMLAttributes<HTMLDivElement> & EuiBadgeGroupProps
>(
  (
    { children, className, gutterSize = 'xs', ...rest },
    ref: Ref<HTMLDivElement>
  ) => {
    const classes = classNames('euiBadgeGroup', className);

    const styles = useEuiMemoizedStyles(euiBadgeGroupStyles);
    const cssStyles = [styles.euiBadgeGroup, styles[gutterSize]];

    return (
      <div css={cssStyles} className={classes} ref={ref} {...rest}>
        {children}
      </div>
    );
  }
);

EuiBadgeGroup.displayName = 'EuiBadgeGroup';
