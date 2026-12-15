/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent } from 'react';
import classNames from 'classnames';
import { EuiTimelineItem, EuiTimelineItemProps } from '../timeline';
import { EuiCommentEvent, EuiCommentEventProps } from './comment_event';
import {
  EuiCommentTimeline,
  EuiCommentTimelineProps,
} from './comment_timeline';

export interface EuiCommentProps
  extends EuiCommentEventProps,
    EuiCommentTimelineProps,
    Omit<EuiTimelineItemProps, 'children' | 'icon' | 'iconAriaLabel'> {}

/**
 * Renders a user comment or an update event as an item of an `EuiCommentList`.
 *
 * @example
 * ```tsx
 * <EuiCommentList aria-label="Comment example">
 *   <EuiComment
 *     event="added a comment"
 *     eventColor="subdued"
 *     timelineAvatarAriaLabel="Jane Doe"
 *     timestamp="on Jan 1, 2020"
 *     username="janed"
 *   >
 *     Phishing emails have been on the rise since February
 *   </EuiComment>
 * </EuiCommentList>
 * ```
 * @see {@link https://eui.elastic.co/docs/components/comment/|EuiComment documentation}
 * @see {@link https://eui.elastic.co/docs/components/comment.md|EuiComment documentation as Markdown, for agents}
 */
export const EuiComment: FunctionComponent<EuiCommentProps> = ({
  children,
  className,
  username,
  event,
  actions,
  timestamp,
  timelineAvatar,
  timelineAvatarAriaLabel,
  eventColor,
  eventIcon,
  eventIconAriaLabel,
  ...rest
}) => {
  const classes = classNames('euiComment', className);

  const isTypeUpdate = !children;
  const verticalAlign = isTypeUpdate ? 'center' : 'top';

  const mainIcon = (
    <EuiCommentTimeline
      timelineAvatar={timelineAvatar}
      timelineAvatarAriaLabel={timelineAvatarAriaLabel}
    />
  );

  return (
    <EuiTimelineItem
      verticalAlign={verticalAlign}
      className={classes}
      icon={mainIcon}
      {...rest}
    >
      <EuiCommentEvent
        username={username}
        actions={actions}
        event={event}
        timestamp={timestamp}
        eventColor={eventColor}
        eventIcon={eventIcon}
        eventIconAriaLabel={eventIconAriaLabel}
      >
        {children}
      </EuiCommentEvent>
    </EuiTimelineItem>
  );
};
