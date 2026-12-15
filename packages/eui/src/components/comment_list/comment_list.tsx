/*
 * Copyright Elasticsearch B.V. and/or licensed to Elasticsearch B.V. under one
 * or more contributor license agreements. Licensed under the Elastic License
 * 2.0 and the Server Side Public License, v 1; you may not use this file except
 * in compliance with, at your election, the Elastic License 2.0 or the Server
 * Side Public License, v 1.
 */

import React, { FunctionComponent } from 'react';
import classNames from 'classnames';
import { EuiComment, EuiCommentProps } from './comment';
import { EuiTimeline, EuiTimelineProps } from '../timeline';

export type EuiCommentListProps = Omit<
  EuiTimelineProps,
  'items' | 'gutterSize'
> & {
  /**
   * List of comments to render, shown before any `children`. See {@link EuiComment}
   */
  comments?: EuiCommentProps[];
  /**
   * Sets the size of the vertical space between each comment
   */
  gutterSize?: EuiTimelineProps['gutterSize'];
};

/**
 * A vertical timeline of comments, such as a discussion or activity feed.
 *
 * @example
 * ```tsx
 * <EuiCommentList
 *   aria-label="Comment list example"
 *   comments={[
 *     {
 *       username: 'janed',
 *       timelineAvatarAriaLabel: 'Jane Doe',
 *       event: 'added a comment',
 *       timestamp: 'on Jan 1, 2020',
 *       children: 'Phishing emails have been on the rise since February',
 *     },
 *     {
 *       username: 'system',
 *       timelineAvatar: 'dot',
 *       timelineAvatarAriaLabel: 'System',
 *       event: 'pushed incident X0Z235',
 *       timestamp: 'on Jan 3, 2020',
 *     },
 *   ]}
 *   gutterSize="m"
 * />
 * ```
 * @see {@link https://eui.elastic.co/docs/components/comment-list/|EuiCommentList documentation}
 * @see {@link https://eui.elastic.co/docs/components/comment-list.md|EuiCommentList documentation as Markdown, for agents}
 */
export const EuiCommentList: FunctionComponent<EuiCommentListProps> = ({
  children,
  className,
  comments,
  gutterSize = 'l',
  ...rest
}) => {
  const classes = classNames('euiCommentList', className);

  let commentElements = null;

  if (comments) {
    commentElements = comments.map((item, index) => (
      <EuiComment key={index} {...item} />
    ));
  }

  return (
    <EuiTimeline className={classes} gutterSize={gutterSize} {...rest}>
      {commentElements}
      {children}
    </EuiTimeline>
  );
};
