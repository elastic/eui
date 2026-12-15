/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent, HTMLAttributes } from 'react';
import { CommonProps } from '../common';
import { useEuiMemoizedStyles } from '../../services';

import {
  EuiTimelineItemEvent,
  EuiTimelineItemEventProps,
} from './timeline_item_event';
import {
  EuiTimelineItemIcon,
  EuiTimelineItemIconProps,
} from './timeline_item_icon';
import { euiTimelineItemStyles } from './timeline_item.styles';
export const VERTICAL_ALIGN = ['top', 'center'] as const;
export type EuiTimelineItemVerticalAlign = (typeof VERTICAL_ALIGN)[number];

export interface EuiTimelineItemProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'>,
    CommonProps,
    Omit<EuiTimelineItemIconProps, 'verticalAlign'>,
    Omit<EuiTimelineItemEventProps, 'verticalAlign'> {
  /**
   * Vertical alignment of the event content relative to the icon. Defaults to `center`, but `EuiComment` uses `top` when it has `children`.
   */
  verticalAlign?: EuiTimelineItemVerticalAlign;
}

/**
 * A single event of an `EuiTimeline`, made of an icon and its content.
 *
 * @example
 * ```tsx
 * <EuiTimeline aria-label="Data lifecycle">
 *   <EuiTimelineItem verticalAlign="top" icon="check" iconAriaLabel="Done">
 *     <EuiSplitPanel.Outer hasBorder grow>
 *       <EuiSplitPanel.Inner>
 *         <EuiTitle size="xs">
 *           <h3>Hot phase</h3>
 *         </EuiTitle>
 *       </EuiSplitPanel.Inner>
 *       <EuiHorizontalRule margin="none" />
 *       <EuiSplitPanel.Inner>
 *         <EuiText size="s">
 *           <p>
 *             Store your most recent, most frequently searched data in the hot
 *             tier. It gives the best search performance.
 *           </p>
 *         </EuiText>
 *       </EuiSplitPanel.Inner>
 *     </EuiSplitPanel.Outer>
 *   </EuiTimelineItem>
 *   <EuiTimelineItem icon="dot" iconAriaLabel="Next">
 *     <EuiText size="s">
 *       <p>Warm phase</p>
 *     </EuiText>
 *   </EuiTimelineItem>
 * </EuiTimeline>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/timeline/|EuiTimelineItem documentation}
 * @see {@link https://eui.elastic.co/docs/components/timeline.md|EuiTimelineItem documentation as Markdown, for agents}
 */
export const EuiTimelineItem: FunctionComponent<EuiTimelineItemProps> = ({
  children,
  verticalAlign = 'center',
  icon,
  iconAriaLabel,
  ...rest
}) => {
  const styles = useEuiMemoizedStyles(euiTimelineItemStyles);
  const cssStyles = [styles.euiTimelineItem, styles[verticalAlign]];

  return (
    <li css={cssStyles} {...rest}>
      <EuiTimelineItemIcon
        icon={icon}
        iconAriaLabel={iconAriaLabel}
        verticalAlign={verticalAlign}
      />

      <EuiTimelineItemEvent verticalAlign={verticalAlign}>
        {children}
      </EuiTimelineItemEvent>
    </li>
  );
};
