/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { HTMLAttributes, FunctionComponent } from 'react';
import { CommonProps } from '../common';
import classNames from 'classnames';
import { useEuiMemoizedStyles } from '../../services';
import { EuiTimelineItem, EuiTimelineItemProps } from './timeline_item';

import { euiTimelineStyles } from './timeline.styles';

export const GUTTER_SIZES = ['m', 'l', 'xl'] as const;
export type EuiTimelineGutterSize = (typeof GUTTER_SIZES)[number];

export interface EuiTimelineProps
  extends HTMLAttributes<HTMLOListElement>,
    CommonProps {
  /**
   * Timeline items to render, as props for {@link EuiTimelineItem}. They render before any `children`.
   */
  items?: EuiTimelineItemProps[];
  /**
   * Sets the vertical space between timeline items, which also lengthens the connecting line.
   */
  gutterSize?: EuiTimelineGutterSize;
}

/**
 * A vertical list of events, each with an icon, connected by a line.
 *
 * @example
 * ```tsx
 * <EuiTimeline
 *   aria-label="Project timeline"
 *   items={[
 *     {
 *       icon: 'mail',
 *       iconAriaLabel: 'Invitation',
 *       children: 'dev@elastic.co was invited to the project.',
 *     },
 *     {
 *       icon: 'pencil',
 *       iconAriaLabel: 'Edited',
 *       children: 'The project was renamed to Revenue Dashboard.',
 *     },
 *     {
 *       icon: 'folder',
 *       iconAriaLabel: 'Archived',
 *       children: 'The project was archived.',
 *     },
 *   ]}
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/timeline/|EuiTimeline documentation}
 * @see {@link https://eui.elastic.co/docs/components/timeline.md|EuiTimeline documentation as Markdown, for agents}
 */
export const EuiTimeline: FunctionComponent<EuiTimelineProps> = ({
  className,
  items = [],
  children,
  gutterSize = 'xl',
  ...rest
}) => {
  const classes = classNames('euiTimeline', className);

  const styles = useEuiMemoizedStyles(euiTimelineStyles);

  const cssStyles = [styles.euiTimeline, styles[gutterSize]];

  return (
    // eslint-disable-next-line jsx-a11y/no-redundant-roles
    <ol className={classes} css={cssStyles} role="list" {...rest}>
      {items.map((item, index) => (
        <EuiTimelineItem key={index} {...item} />
      ))}
      {children}
    </ol>
  );
};
