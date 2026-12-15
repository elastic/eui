/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, ReactNode } from 'react';

import { useEuiMemoizedStyles } from '../../services';
import { euiTimelineItemEventStyles } from './timeline_item_event.styles';
import { EuiTimelineItemVerticalAlign } from './timeline_item';

export interface EuiTimelineItemEventProps {
  /**
   * The event content. Any node, but preferably an `EuiPanel`.
   */
  children: ReactNode;
  /**
   * Aligns the event vertically against the icon: `top` or `center`.
   */
  verticalAlign?: EuiTimelineItemVerticalAlign;
}

/**
 * The content of an `EuiTimelineItem`, placed beside the icon.
 *
 * @see {@link https://eui.elastic.co/docs/components/timeline/|EuiTimelineItemEvent documentation}
 * @see {@link https://eui.elastic.co/docs/components/timeline.md|EuiTimelineItemEvent documentation as Markdown, for agents}
 */
export const EuiTimelineItemEvent: FunctionComponent<
  EuiTimelineItemEventProps
> = ({ children, verticalAlign = 'center' }) => {
  const styles = useEuiMemoizedStyles(euiTimelineItemEventStyles);
  const cssStyles = [styles.euiTimelineItemEvent, styles[verticalAlign]];

  return <div css={cssStyles}>{children}</div>;
};
